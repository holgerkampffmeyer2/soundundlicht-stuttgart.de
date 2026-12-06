#!/usr/bin/env node
/**
 * Erzeugt Twitter-/Open-Graph-taugliche JPEG-Vorschauen für alle Seiten in dist/.
 *
 * Die Seiten übergeben an <Layout image="..."> aktuell WebP-Motive. Twitter/X und
 * LinkedIn ignorieren WebP in Link-Previews häufig. Deshalb passiert nach dem
 * statischen Build:
 *   1. alle og:image-/twitter:image-URLs aus dist/**\/*.html lesen,
 *   2. für jede WebP/AVIF-Quelle ein 1200x630-JPEG (Cover-Crop) rendern,
 *   3. beide Meta-Tags auf die erzeugte JPEG-URL umschreiben.
 *
 * Läuft in `pnpm run build`, `build:full` und `build:full-with-images`.
 */
import fs from 'node:fs';
import fsp from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath, pathToFileURL } from 'node:url';
import sharp from 'sharp';

export const OG_WIDTH = 1200;
export const OG_HEIGHT = 630;
const OG_QUALITY = 82;
const GENERATED_NAME = /^og-[a-z0-9-]+\.jpg$/;

const META_TAGS = [
  { attr: 'property', name: 'og:image' },
  { attr: 'name', name: 'twitter:image' },
];

function metaPattern({ attr, name }) {
  return new RegExp(`<meta\\s+${attr}="${name}"\\s+content="([^"]*)"`, 'g');
}

function metaRewritePattern({ attr, name }) {
  return new RegExp(`(<meta\\s+${attr}="${name}"\\s+content=")([^"]*)(")`, 'g');
}

/** Liefert alle OG-/Twitter-Bild-URLs einer HTML-Seite (dedupliziert). */
export function extractOgImageUrls(html) {
  const urls = new Set();
  for (const tag of META_TAGS) {
    for (const match of html.matchAll(metaPattern(tag))) urls.add(match[1]);
  }
  return [...urls];
}

/** Ersetzt OG-/Twitter-Bild-URLs anhand einer Map<alteUrl, neueUrl>. */
export function rewriteOgImageUrls(html, replacements) {
  let result = html;
  for (const tag of META_TAGS) {
    result = result.replace(metaRewritePattern(tag), (match, prefix, url, suffix) => {
      const next = replacements.get(url);
      return next ? `${prefix}${next}${suffix}` : match;
    });
  }
  return result;
}

/** Dateisystemfreundlicher Slug inkl. Umlaut-Transliteration. */
export function slugify(value) {
  return value
    .replace(/ä/g, 'ae')
    .replace(/ö/g, 'oe')
    .replace(/ü/g, 'ue')
    .replace(/Ä/g, 'Ae')
    .replace(/Ö/g, 'Oe')
    .replace(/Ü/g, 'Ue')
    .replace(/ß/g, 'ss')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/** Stabiler, kollisionsfreier Dateiname für ein Quellbild. */
export function ogFileName(sourcePath) {
  const parsed = path.parse(sourcePath);
  const slug = slugify(parsed.name) || 'image';
  const hash = crypto.createHash('sha1').update(sourcePath).digest('hex').slice(0, 8);
  return `og-${slug}-${hash}.jpg`;
}

/** JPEG/PNG sind für Social-Cards sicher, alles andere wird konvertiert. */
export function isSocialSafeImage(urlPath) {
  return /\.(jpe?g|png)$/i.test(urlPath);
}

/** Findet die Quelldatei zu einer absoluten OG-URL in public/ oder dist/. */
export function resolveSourceFile(url, { publicDir, distDir }) {
  let pathname;
  try {
    pathname = decodeURIComponent(new URL(url).pathname);
  } catch {
    return null;
  }

  for (const file of [path.join(publicDir, pathname), path.join(distDir, pathname)]) {
    if (fs.existsSync(file) && fs.statSync(file).isFile()) return file;
  }
  return null;
}

async function main() {
  const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
  const publicDir = path.join(root, 'public');
  const distDir = path.join(root, 'dist');
  const ogDir = path.join(distDir, 'og');

  if (!fs.existsSync(distDir)) {
    throw new Error('dist/ fehlt – zuerst `astro build` ausführen.');
  }

  const htmlFiles = (await fsp.readdir(distDir, { recursive: true }))
    .filter((file) => file.endsWith('.html'))
    .map((file) => path.join(distDir, file));

  const replacements = new Map();
  const jobs = [];
  const warnings = [];
  const referencedGenerated = new Set();

  // Pre-scan existing generated JPEGs to avoid re-converting
  const existingGenerated = new Set();
  if (fs.existsSync(ogDir)) {
    for (const entry of await fsp.readdir(ogDir)) {
      if (GENERATED_NAME.test(entry)) existingGenerated.add(entry);
    }
  }

  for (const file of htmlFiles) {
    const html = await fsp.readFile(file, 'utf8');
    for (const url of extractOgImageUrls(html)) {
      if (replacements.has(url)) continue;

      let pathname;
      try {
        pathname = new URL(url).pathname;
      } catch {
        warnings.push(`${path.relative(root, file)}: ungültige URL ${url}`);
        continue;
      }

      const baseName = path.posix.basename(pathname);
      if (pathname.startsWith('/og/') && GENERATED_NAME.test(baseName)) {
        referencedGenerated.add(baseName);
        continue;
      }
      if (isSocialSafeImage(pathname)) continue;

      const source = resolveSourceFile(url, { publicDir, distDir });
      if (!source) {
        warnings.push(`${path.relative(root, file)}: Quelle nicht gefunden: ${url}`);
        continue;
      }

      const relativeSource = path.relative(root, source).split(path.sep).join('/');
      const name = ogFileName(relativeSource);
      const targetPath = path.join(ogDir, name);
      
      // Skip if already generated (idempotent)
      if (existingGenerated.has(name) && fs.existsSync(targetPath)) {
        replacements.set(url, new URL(`/og/${name}`, url).href);
        referencedGenerated.add(name);
        continue;
      }
      
      replacements.set(url, new URL(`/og/${name}`, url).href);
      jobs.push({ source, target: targetPath, name });
    }
  }

  await fsp.mkdir(ogDir, { recursive: true });

  for (const { source, target } of jobs) {
    await sharp(source)
      .rotate()
      .resize(OG_WIDTH, OG_HEIGHT, { fit: 'cover', position: 'centre' })
      .jpeg({ quality: OG_QUALITY, mozjpeg: true, progressive: true })
      .toFile(target);
  }

  // Veraltete, früher erzeugte Varianten entfernen – aber nur solche, die keine
  // Seite mehr referenziert (macht wiederholte Läufe ohne Rebuild idempotent).
  const expected = new Set([...jobs.map((job) => job.name), ...referencedGenerated]);
  for (const entry of await fsp.readdir(ogDir)) {
    if (GENERATED_NAME.test(entry) && !expected.has(entry)) {
      await fsp.rm(path.join(ogDir, entry));
    }
  }

  let updatedPages = 0;
  for (const file of htmlFiles) {
    const before = await fsp.readFile(file, 'utf8');
    const after = rewriteOgImageUrls(before, replacements);
    if (after !== before) {
      await fsp.writeFile(file, after);
      updatedPages += 1;
    }
  }

  const remaining = [];
  for (const file of htmlFiles) {
    const html = await fsp.readFile(file, 'utf8');
    for (const url of extractOgImageUrls(html)) {
      let pathname;
      try {
        pathname = new URL(url).pathname;
      } catch {
        continue;
      }
      if (!isSocialSafeImage(pathname)) {
        remaining.push(`${path.relative(root, file)} → ${url}`);
      }
    }
  }

  for (const warning of warnings) console.warn(`⚠️  ${warning}`);
  console.log(`✅ OG images: ${jobs.length} JPEG(s) erzeugt, ${updatedPages} HTML-Seite(n) aktualisiert`);

  if (remaining.length > 0) {
    console.error('❌ Nicht-JPEG/PNG OG-Bilder verbleiben:');
    for (const entry of remaining.slice(0, 20)) console.error(`   - ${entry}`);
    process.exitCode = 1;
  }
}

const isDirectRun =
  process.argv[1] && pathToFileURL(path.resolve(process.argv[1])).href === import.meta.url;

if (isDirectRun) {
  main().catch((error) => {
    console.error(`❌ OG-Generierung fehlgeschlagen: ${error.message}`);
    process.exit(1);
  });
}
