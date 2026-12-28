import { test, expect } from '@playwright/test';

test.use({ baseURL: 'http://127.0.0.1:4329' });

test('DJ highlights and package contents follow the selected sound variant', async ({ page }) => {
  await page.goto('/vermietung/djpaket-fildern.html');
  await page.locator('[data-dj-upgrade-slug="djpaket-icoa-22"]').locator('xpath=ancestor::label').click();
  await expect(page.locator('[data-package-feature="dj-sound"]')).toContainText('2× ICOA 12 A mit 2× ICOA SUB 15 A');
  await expect(page.locator('[data-package-content="dj-sound"]')).toContainText('2× LD Systems ICOA 12 A + 2× ICOA SUB 15 A');
  await expect(page.locator('[data-package-content="dj-sound"]')).toHaveAttribute('href', '/vermietung/ld-icoa-club-paket');
});

test('Karaoke highlight and package contents follow microphone variant', async ({ page }) => {
  await page.goto('/vermietung/karaoke-paket.html');
  await page.locator('[data-karaoke-upgrade-slug="karaoke-paket-wireless"]').locator('xpath=ancestor::label').click();
  await expect(page.locator('[data-package-feature="karaoke-mic"]')).toContainText('JBL Funkmikrofone');
  await expect(page.locator('[data-package-content="karaoke-mic"]')).toContainText('JBL PartyBox Wireless Mics');
  await expect(page.locator('[data-package-content="karaoke-mic"]')).toHaveAttribute('href', '/vermietung/jbl-partybox-wireless-mic');
});

test('Veranstaltungspaket highlights and package contents follow sound variant', async ({ page }) => {
  await page.goto('/vermietung/veranstaltungspaket-stuttgart.html');
  await page.locator('[data-veranstaltung-upgrade-slug="veranstaltungspaket-icoa-21"]').locator('xpath=ancestor::label').click();
  await expect(page.locator('[data-package-feature="veranstaltung-sound"]')).toContainText('1× ICOA SUB 15 A');
  await expect(page.locator('[data-package-content="veranstaltung-sound"]')).toContainText('1× ICOA SUB 15 A');
  await expect(page.locator('[data-package-content="veranstaltung-sound"]')).toHaveAttribute('href', '/vermietung/ld-icoa-party-paket');
});
