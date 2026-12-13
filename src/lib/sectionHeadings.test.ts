// @vitest-environment node
import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const SRC_DIR = fileURLToPath(new URL('..', import.meta.url));

function collectAstroFiles(dir: string): string[] {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  return entries.flatMap((entry) => {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) return collectAstroFiles(fullPath);
    return entry.name.endsWith('.astro') ? [fullPath] : [];
  });
}

/** Entfernt Frontmatter, Scripts und Styles, behält aber die Zeilennummern bei. */
function blank(text: string): string {
  return text.replace(/[^\n]/g, '');
}

/**
 * Leert alle Blöcke eines Tags (`<script>`/`<style>`), inklusive Inhalt.
 * Bewusst ohne Tag-Regex, damit auch Varianten wie `</script >` sauber enden.
 */
function blankTagBlocks(source: string, tag: 'script' | 'style'): string {
  const lower = source.toLowerCase();
  const openToken = `<${tag}`;
  const closeToken = `</${tag}`;
  let result = '';
  let index = 0;

  for (;;) {
    const open = lower.indexOf(openToken, index);
    if (open === -1) break;

    const openEnd = lower.indexOf('>', open);
    if (openEnd === -1) break;

    const close = lower.indexOf(closeToken, openEnd);
    if (close === -1) {
      // Unvollständiger Block: Rest bis Dateiende bleibt Code-Kontext.
      return result + source.slice(index, open) + blank(source.slice(open));
    }

    const closeEnd = lower.indexOf('>', close);
    const blockEnd = closeEnd === -1 ? source.length : closeEnd + 1;
    result += source.slice(index, open) + blank(source.slice(open, blockEnd));
    index = blockEnd;
  }

  return result + source.slice(index);
}

function stripNonMarkup(source: string): string {
  const withoutFrontmatter = source.replace(/^---[\s\S]*?\n---/, (block) => blank(block));
  return blankTagBlocks(blankTagBlocks(withoutFrontmatter, 'script'), 'style');
}

function checkFile(file: string): string[] {
  const source = stripNonMarkup(fs.readFileSync(file, 'utf8'));
  const tagPattern = /<section\b[^>]*>|<\/section>/gi;
  const stack: { start: number; openEnd: number; tag: string }[] = [];
  const violations: string[] = [];
  let match: RegExpExecArray | null;

  while ((match = tagPattern.exec(source)) !== null) {
    const tag = match[0];

    if (/^<section\b/i.test(tag)) {
      if (tag.trimEnd().endsWith('/>')) continue;
      stack.push({ start: match.index, openEnd: tagPattern.lastIndex, tag });
      continue;
    }

    const open = stack.pop();
    if (!open) continue;

    const body = source.slice(open.openEnd, match.index);
    if (!/<h[1-6][\s>]/i.test(body)) {
      const line = source.slice(0, open.start).split('\n').length;
      const shortTag = open.tag.length > 100 ? `${open.tag.slice(0, 100)}…` : open.tag;
      violations.push(`${path.relative(SRC_DIR, file)}:${line} ${shortTag}`);
    }
  }

  return violations;
}

describe('[A11Y-HEADINGS] Section-Elemente', () => {
  it('jede <section> enthält eine h1–h6-Überschrift (sonst <div> verwenden)', () => {
    const violations = collectAstroFiles(SRC_DIR).flatMap(checkFile);
    expect(violations).toEqual([]);
  });
});
