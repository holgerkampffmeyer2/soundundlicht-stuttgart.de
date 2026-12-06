// @vitest-environment node
import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const RATGEBER_DIR = path.join(ROOT, 'content/ratgeber');
const PRODUCT_DIR = path.join(ROOT, 'content/products');

const REQUIRED_FIELDS = [
  'title',
  'headline',
  'description',
  'pubDate',
  'category',
  'image',
  'imageAlt',
  'lead',
];

const WIR_PATTERN = /\b(wir|uns|unser|unsere|unserem|unseren|unserer|unseres)\b/i;

function readEntries(): { file: string; source: string; frontmatter: string; body: string }[] {
  return fs
    .readdirSync(RATGEBER_DIR)
    .filter((file) => file.endsWith('.md'))
    .map((file) => {
      const source = fs.readFileSync(path.join(RATGEBER_DIR, file), 'utf8');
      const match = source.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
      return {
        file,
        source,
        frontmatter: match?.[1] ?? '',
        body: match?.[2] ?? '',
      };
    });
}

function field(source: string, key: string): string | undefined {
  return source.match(new RegExp(`^${key}:\\s*"?([^"\\n]*)"?`, 'm'))?.[1]?.trim();
}

function relatedProducts(frontmatter: string): string[] {
  const block = frontmatter.match(/^relatedProducts:\s*\n((?:\s+-\s+.+\n?)*)/m)?.[1] ?? '';
  return [...block.matchAll(/-\s+(.+)/g)].map((match) => match[1].trim());
}

describe('[RAT-07] Ratgeber-Inhalte', () => {
  const entries = readEntries();

  it('enthält mindestens einen Artikel', () => {
    expect(entries.length).toBeGreaterThan(0);
  });

  it('setzt alle Pflichtfelder und ein H1-freies Markdown', () => {
    for (const entry of entries) {
      for (const key of REQUIRED_FIELDS) {
        expect(field(entry.frontmatter, key), `${entry.file}: ${key}`).toBeTruthy();
      }
      expect(entry.body, `${entry.file}: H1 im Body`).not.toMatch(/^#\s/m);
      expect(entry.body.trim().length, `${entry.file}: Body`).toBeGreaterThan(500);
    }
  });

  it('formuliert in der Ich-Perspektive', () => {
    for (const entry of entries) {
      const match = entry.source.match(WIR_PATTERN);
      expect(match?.[0], `${entry.file}: "${match?.[0]}" gefunden`).toBeUndefined();
    }
  });

  it('verwendet eindeutige Titel und Meta-Descriptions', () => {
    const titles = entries.map((entry) => field(entry.frontmatter, 'title'));
    const descriptions = entries.map((entry) => field(entry.frontmatter, 'description'));
    expect(new Set(titles).size).toBe(titles.length);
    expect(new Set(descriptions).size).toBe(descriptions.length);
  });

  it('referenziert nur vorhandene Produkt-Slugs', () => {
    const productSlugs = new Set(
      fs
        .readdirSync(PRODUCT_DIR)
        .filter((file) => file.endsWith('.yml'))
        .map((file) => file.replace(/\.yml$/, ''))
    );

    for (const entry of entries) {
      for (const slug of relatedProducts(entry.frontmatter)) {
        expect(productSlugs.has(slug), `${entry.file}: unbekanntes Produkt "${slug}"`).toBe(true);
      }
    }
  });
});
