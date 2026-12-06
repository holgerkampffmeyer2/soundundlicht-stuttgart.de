import { test, expect, type Page } from '@playwright/test';
import { getJsonLdNodes, jsonLdTypes } from './helpers/jsonld';

const BASE_URL = 'https://soundundlicht-stuttgart.de';
const ARTICLE_PATH = '/ratgeber/karaoke-party-planen';

function isOwnUrl(value: string): boolean {
  try {
    return new URL(value).origin === BASE_URL;
  } catch {
    return false;
  }
}

async function visit(page: Page, path: string): Promise<void> {
  const response = await page.goto(path);
  expect(response?.status()).toBe(200);
}

test.describe('Ratgeber', () => {
  test('[REQ-RAT-01] Hub listet veröffentlichte Artikel', async ({ page }) => {
    await visit(page, '/ratgeber');

    await expect(page.locator('main h1')).toHaveCount(1);
    await expect(page.locator(`a[href="${ARTICLE_PATH}"]`).first()).toBeVisible();
    await expect(page.locator(`a[href="${ARTICLE_PATH}"]`).first()).toContainText('Karaoke-Party planen');
  });

  test('[REQ-RAT-02] Artikelseite hat genau eine H1 und vollständige Metazeile', async ({ page }) => {
    await visit(page, ARTICLE_PATH);

    await expect(page.locator('main h1')).toHaveCount(1);
    await expect(page.locator('main h1')).toContainText('Karaoke-Party planen');

    const hero = page.locator('main h1').locator('..');
    await expect(hero).toContainText('Von Holger Kampffmeyer');
    await expect(hero).toContainText('Min. Lesezeit');
    await expect(hero.locator('time')).toHaveCount(1);
  });

  test('[REQ-RAT-02] Inhaltsverzeichnis verlinkt vorhandene Anker', async ({ page }) => {
    await visit(page, ARTICLE_PATH);

    const tocLinks = page.locator('nav[aria-label="Inhaltsverzeichnis"] a[href^="#"]');
    expect(await tocLinks.count()).toBeGreaterThan(0);

    const hrefs = await tocLinks.evaluateAll((links) =>
      Array.from(new Set(links.map((link) => link.getAttribute('href')?.slice(1)).filter(Boolean)))
    );

    for (const id of hrefs) {
      await expect(page.locator(`#${id}`), `Anker #${id}`).toHaveCount(1);
    }
  });

  test('[REQ-RAT-02] Checkliste ist als GFM-Task-List ausgezeichnet', async ({ page }) => {
    await visit(page, ARTICLE_PATH);

    const checkboxes = page.locator('.article-prose input[type="checkbox"]');
    await expect(checkboxes).toHaveCount(5);
  });

  test('[REQ-RAT-03] Meta-Tags und Canonical', async ({ page }) => {
    await visit(page, ARTICLE_PATH);

    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', `${BASE_URL}${ARTICLE_PATH}`);
    await expect(page.locator('meta[name="description"]')).toHaveAttribute(
      'content',
      /Karaoke-Abend in Stuttgart planen/
    );
    await expect(page).toHaveTitle('Karaoke-Party planen: Technik & Fehler vermeiden');
  });

  test('[REQ-RAT-03] Article-JSON-LD ist vollständig und absolut', async ({ page }) => {
    await visit(page, ARTICLE_PATH);

    const nodes = await getJsonLdNodes(page);
    const types = jsonLdTypes(nodes);
    expect(types).toContain('Article');
    expect(types).toContain('BreadcrumbList');
    expect(types).toContain('FAQPage');
    expect(types).not.toContain('Product');

    const article = nodes.find((node) => node['@type'] === 'Article');
    expect(article).toBeTruthy();
    expect(article?.['headline']).toContain('Karaoke-Party planen');
    expect(article?.['datePublished']).toBeTruthy();
    expect(article?.['dateModified']).toBeTruthy();
    expect(article?.['inLanguage']).toBe('de-DE');

    const images = article?.['image'] as string[];
    expect(Array.isArray(images)).toBeTruthy();
    for (const image of images) {
      expect(isOwnUrl(image)).toBeTruthy();
    }

    expect(parentId(article?.['author'])).toBe(`${BASE_URL}/#person`);    expect(parentId(article?.['publisher'])).toBe(`${BASE_URL}/#organization`);

    const mainEntity = article?.['mainEntityOfPage'] as { '@id'?: string } | undefined;
    expect(mainEntity?.['@id']).toBe(`${BASE_URL}${ARTICLE_PATH}`);
  });

  test('[REQ-RAT-03] FAQPage-JSON-LD enthält die Frontmatter-Fragen', async ({ page }) => {
    await visit(page, ARTICLE_PATH);

    const nodes = await getJsonLdNodes(page);
    const faq = nodes.find((node) => node['@type'] === 'FAQPage');
    const mainEntity = faq?.['mainEntity'] as { name: string }[];
    expect(Array.isArray(mainEntity)).toBeTruthy();
    expect(mainEntity.length).toBe(3);
    expect(mainEntity.map((entry) => entry.name)).toContain('Brauche ich für Karaoke eine eigene Software?');
  });

  test('[REQ-RAT-04] Artikel verlinkt die passenden Produkte', async ({ page }) => {
    await visit(page, ARTICLE_PATH);

    for (const href of [
      '/vermietung/karaoke-paket',
      '/vermietung/jbl-partybox-wireless-mic',
      '/vermietung/mini-party-beamer',
      '/vermietung/pakete',
    ]) {
      await expect(page.locator(`.article-prose a[href="${href}"]`).first(), href).toBeVisible();
    }
  });

  test('[REQ-RAT-04] Karaoke-Produktseite verlinkt zurück auf den Artikel', async ({ page }) => {
    await visit(page, '/vermietung/karaoke-paket');

    await expect(page.locator(`main a[href="${ARTICLE_PATH}"]`).first()).toBeVisible();
  });

  test('[REQ-RAT-05] Startseiten-Teaser verlinkt Artikel und Hub', async ({ page }) => {
    await visit(page, '/');

    const teaser = page.locator('#ratgeber');
    await expect(teaser).toHaveCount(1);
    await expect(teaser.locator(`a[href="${ARTICLE_PATH}"]`).first()).toBeVisible();
    await expect(teaser.locator('a[href="/ratgeber"]').first()).toBeVisible();
  });

  test('[REQ-RAT-05] Footer verlinkt die neuesten Artikel', async ({ page }) => {
    await visit(page, '/');

    await expect(page.locator('footer a[href="/ratgeber"]')).toHaveCount(1);
    await expect(page.locator(`footer a[href="${ARTICLE_PATH}"]`)).toHaveCount(1);
  });
});

function parentId(value: unknown): string | undefined {
  if (typeof value !== 'object' || value === null) return undefined;
  return (value as { '@id'?: string })['@id'];
}
