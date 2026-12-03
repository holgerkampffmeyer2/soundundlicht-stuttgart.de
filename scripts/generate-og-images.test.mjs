import { describe, expect, it } from 'vitest';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  extractOgImageUrls,
  isSocialSafeImage,
  ogFileName,
  resolveSourceFile,
  rewriteOgImageUrls,
  slugify,
} from './generate-og-images.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIRECTORY = { publicDir: path.join(ROOT, 'public'), distDir: path.join(ROOT, 'dist') };

const HTML = `<!doctype html><html><head>
<meta property="og:image" content="https://soundundlicht-stuttgart.de/img/header.webp">
<meta name="twitter:image" content="https://soundundlicht-stuttgart.de/img/header.webp">
<meta property="og:image" content="https://soundundlicht-stuttgart.de/img/cities/b%C3%B6blingen.webp">
</head><body></body></html>`;

describe('generate-og-images', () => {
  it('findet og:image und twitter:image dedupliziert', () => {
    expect(extractOgImageUrls(HTML)).toEqual([
      'https://soundundlicht-stuttgart.de/img/header.webp',
      'https://soundundlicht-stuttgart.de/img/cities/b%C3%B6blingen.webp',
    ]);
  });

  it('schreibt beide Meta-Tags auf die JPEG-URL um', () => {
    const oldUrl = 'https://soundundlicht-stuttgart.de/img/header.webp';
    const jpegUrl = 'https://soundundlicht-stuttgart.de/og/og-header-12345678.jpg';
    const output = rewriteOgImageUrls(HTML, new Map([[oldUrl, jpegUrl]]));

    expect(output.match(/og\/og-header-12345678\.jpg/g)).toHaveLength(2);
    expect(output).not.toContain('/img/header.webp');
  });

  it('erzeugt stabile, URL-sichere Dateinamen', () => {
    const slug = slugify('böblingen');
    expect(slug).toBe('boeblingen');

    const fileName = ogFileName('public/img/cities/böblingen.webp');
    expect(fileName).toBe(ogFileName('public/img/cities/böblingen.webp'));
    expect(fileName).toMatch(/^og-boeblingen-[0-9a-f]{8}\.jpg$/);
    expect(ogFileName('public/img/header.webp')).not.toBe(
      ogFileName('public/img/cities/header.webp'),
    );
  });

  it('erkennt social-sichere Bildformate', () => {
    expect(isSocialSafeImage('/img/x.jpg')).toBe(true);
    expect(isSocialSafeImage('/img/x.JPEG')).toBe(true);
    expect(isSocialSafeImage('/img/x.png')).toBe(true);
    expect(isSocialSafeImage('/img/x.webp')).toBe(false);
    expect(isSocialSafeImage('/img/x.avif')).toBe(false);
  });

  it('löst öffentliche Quellen auf und dekodiert URLs', () => {
    expect(
      resolveSourceFile('https://soundundlicht-stuttgart.de/img/header.webp', DIRECTORY),
    ).toBe(path.join(ROOT, 'public', 'img', 'header.webp'));

    expect(
      resolveSourceFile('https://soundundlicht-stuttgart.de/img/does-not-exist.webp', DIRECTORY),
    ).toBeNull();
  });
});
