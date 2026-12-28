import { describe, expect, it } from 'vitest';
import {
  DJ_PAKET_UPGRADE_GROUP,
  getSelectedDjPaketSlug,
  isDjPaketUpgradeSlug,
  shouldReapplyDjPaketSelection,
} from './djPaketeUpgrade';

describe('djPaketeUpgrade', () => {
  it('defines the four DJ sound variants in value order', () => {
    expect(DJ_PAKET_UPGRADE_GROUP).toEqual([
      'djpaket-icoa-tops',
      'djpaket-fildern',
      'djpaket-icoa-21',
      'djpaket-icoa-22',
    ]);
  });

  it('recognizes DJ variant slugs', () => {
    expect(isDjPaketUpgradeSlug('djpaket-icoa-21')).toBe(true);
    expect(isDjPaketUpgradeSlug('djpaket-fildern')).toBe(true);
    expect(isDjPaketUpgradeSlug('ld-icoa-club-paket')).toBe(false);
  });

  it('uses the cart selection before the page fallback', () => {
    expect(getSelectedDjPaketSlug(['djpaket-icoa-22'], 'djpaket-fildern')).toBe('djpaket-icoa-22');
  });

  it('falls back to the Maui variant', () => {
    expect(getSelectedDjPaketSlug([], 'djpaket-fildern')).toBe('djpaket-fildern');
  });

  it('detects stale page events', () => {
    expect(shouldReapplyDjPaketSelection('djpaket-icoa-tops', 'djpaket-icoa-21')).toBe(true);
    expect(shouldReapplyDjPaketSelection('djpaket-icoa-21', 'djpaket-icoa-21')).toBe(false);
  });
});
