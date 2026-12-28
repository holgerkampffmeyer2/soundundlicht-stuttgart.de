import { test, expect } from '@playwright/test';

test.use({ baseURL: 'http://127.0.0.1:4327' });

test('Karaoke microphones replace each other in the wishlist', async ({ page }) => {
  await page.goto('/vermietung/karaoke-paket.html');
  await page.evaluate(() => localStorage.clear());
  await page.reload();

  await page.locator('[data-karaoke-upgrade-slug="karaoke-paket-wireless"]').locator('xpath=ancestor::label').click();
  await page.waitForTimeout(100);

  const cart = await page.evaluate(() => {
    const raw = localStorage.getItem('sls_merkliste');
    return raw ? JSON.parse(raw).items.map((item: { slug: string }) => item.slug) : [];
  });
  expect(cart).toEqual(['karaoke-paket-wireless']);
  await expect(page.locator('[data-karaoke-package-price]').first()).toContainText('ab 140€ / Tag');
});

test('Veranstaltungspaket sound variants replace each other', async ({ page }) => {
  await page.goto('/vermietung/veranstaltungspaket-stuttgart.html');
  await page.evaluate(() => localStorage.clear());
  await page.reload();

  for (const [slug, price] of [
    ['veranstaltungspaket-icoa-tops', 'ab 180€ / Tag'],
    ['veranstaltungspaket-stuttgart', 'ab 200€ / Tag'],
    ['veranstaltungspaket-icoa-21', 'ab 220€ / Tag'],
    ['veranstaltungspaket-icoa-22', 'ab 240€ / Tag'],
  ]) {
    await page.locator(`[data-veranstaltung-upgrade-slug="${slug}"]`).locator('xpath=ancestor::label').click();
    await page.waitForTimeout(100);

    const cart = await page.evaluate(() => {
      const raw = localStorage.getItem('sls_merkliste');
      return raw ? JSON.parse(raw).items.map((item: { slug: string }) => item.slug) : [];
    });
    expect(cart).toEqual([slug]);
    await expect(page.locator('[data-veranstaltung-package-price]').first()).toContainText(price);
  }
});
