#!/usr/bin/env node
/**
 * HTML validation via validatehtml.com (free single-page endpoint, no API key).
 *
 * Usage:
 *   node scripts/validate-html.mjs                       # first 5 URLs from public/urllist.txt
 *   node scripts/validate-html.mjs --limit 10            # first 10 URLs from urllist.txt
 *   node scripts/validate-html.mjs --all                 # all URLs from urllist.txt
 *   node scripts/validate-html.mjs / /faq                # relative paths against BASE_URL
 *   node scripts/validate-html.mjs dist/index.html       # local built HTML (before deploy/push)
 *   node scripts/validate-html.mjs --fail-on-warning ... # also fail on warnings
 *
 * Environment:
 *   BASE_URL            site base for relative paths (default: https://soundundlicht-stuttgart.de)
 *   VALIDATE_HTML_API   validator endpoint (default: https://validatehtml.com/api/validate)
 *
 * Exits with code 1 on spec errors (or warnings with --fail-on-warning) and request failures.
 */
import fs from 'node:fs';
import path from 'node:path';
import process from 'node:process';

const ROOT_DIR = process.cwd();
const DEFAULT_BASE_URL = 'https://soundundlicht-stuttgart.de';
const API_URL = process.env.VALIDATE_HTML_API || 'https://validatehtml.com/api/validate';
const URLLIST = path.join(ROOT_DIR, 'public/urllist.txt');

const HELP = `Usage: node scripts/validate-html.mjs [options] [targets...]

Options:
  --limit <n>          Number of URLs from public/urllist.txt (default: 5)
  --all                Validate all URLs from public/urllist.txt
  --fail-on-warning    Exit with code 1 when warnings are found
  -h, --help           Show this help

Targets:
  Absolute http(s) URL, site-relative path (resolved against BASE_URL),
  or local .html file (e.g. dist/index.html).
`;

function parseArgs(argv) {
  const options = { limit: 5, all: false, failOnWarning: false, targets: [] };
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === '--help' || arg === '-h') {
      console.log(HELP);
      process.exit(0);
    } else if (arg === '--all') {
      options.all = true;
    } else if (arg === '--fail-on-warning') {
      options.failOnWarning = true;
    } else if (arg === '--limit') {
      const value = Number(argv[++i]);
      if (!Number.isInteger(value) || value < 1) {
        throw new Error('--limit requires a positive integer');
      }
      options.limit = value;
    } else if (arg.startsWith('-')) {
      throw new Error(`Unknown option: ${arg}`);
    } else {
      options.targets.push(arg);
    }
  }
  return options;
}

function resolveTargets(options, baseUrl) {
  if (options.targets.length > 0) {
    return options.targets.map((target) => {
      const localFile = path.resolve(ROOT_DIR, target);
      if (target.endsWith('.html') || fs.existsSync(localFile)) {
        if (!fs.existsSync(localFile)) {
          throw new Error(`Local HTML file not found: ${target}`);
        }
        return { label: target, payload: { html: fs.readFileSync(localFile, 'utf8') } };
      }
      const url = /^https?:\/\//i.test(target) ? target : new URL(target, baseUrl).href;
      return { label: url, payload: { url } };
    });
  }

  const urls = fs
    .readFileSync(URLLIST, 'utf8')
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean);
  const selected = options.all ? urls : urls.slice(0, options.limit);
  if (selected.length === 0) {
    throw new Error(`No URLs found in ${URLLIST}`);
  }
  return selected.map((url) => ({ label: url, payload: { url } }));
}

function groupFindings(messages) {
  const groups = new Map();
  for (const message of messages || []) {
    const key = `${message.severity} | ${message.ruleId || 'unknown'} | ${message.message}`;
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(`${message.line}:${message.column}`);
  }
  return groups;
}

async function validate(target) {
  const response = await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(target.payload),
  });
  const data = await response.json();
  if (!response.ok) {
    throw new Error(`HTTP ${response.status}: ${data.error || JSON.stringify(data)}`);
  }
  return data;
}

async function main() {
  let options;
  try {
    options = parseArgs(process.argv.slice(2));
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }

  const baseUrl = process.env.BASE_URL || DEFAULT_BASE_URL;
  let targets;
  try {
    targets = resolveTargets(options, baseUrl);
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }

  let totalErrors = 0;
  let totalWarnings = 0;
  let failedRequests = 0;

  console.log(`Validating ${targets.length} page(s) via ${new URL(API_URL).host}`);

  for (const target of targets) {
    let result;
    try {
      result = await validate(target);
    } catch (error) {
      failedRequests++;
      console.error(`FAIL ${target.label} - ${error.message}`);
      continue;
    }

    const errors = result.errors ?? 0;
    const warnings = result.warnings ?? 0;
    totalErrors += errors;
    totalWarnings += warnings;
    const status = result.valid && errors === 0 ? 'PASS' : 'FAIL';
    console.log(`${status} ${target.label} - valid=${result.valid} errors=${errors} warnings=${warnings}`);

    const groups = groupFindings(result.messages);
    for (const [key, locations] of groups) {
      const sample = locations.slice(0, 4).join(', ');
      const more = locations.length > 4 ? ` (+${locations.length - 4})` : '';
      console.log(`    ${locations.length}x ${key} @ ${sample}${more}`);
    }
  }

  console.log(`\nSummary: ${targets.length} page(s), ${totalErrors} errors, ${totalWarnings} warnings, ${failedRequests} failed request(s)`);
  if (failedRequests > 0 || totalErrors > 0 || (options.failOnWarning && totalWarnings > 0)) {
    process.exit(1);
  }
}

await main();
