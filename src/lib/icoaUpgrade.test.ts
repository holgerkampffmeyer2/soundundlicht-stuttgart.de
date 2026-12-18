import { describe, it, expect } from 'vitest';
import {
  ICOA_UPGRADE_GROUP,
  getSelectedIcoaSlug,
  isIcoaUpgradeSlug,
  shouldReapplyIcoaSelection,
} from './icoaUpgrade';

describe('icoaUpgrade', () => {
  it('defines the upgrade path order (2 tops -> 2 tops + 1 sub -> 2 tops + 2 subs)', () => {
    expect(ICOA_UPGRADE_GROUP).toEqual([
      'ld-icoa-top-paar',
      'ld-icoa-party-paket',
      'ld-icoa-club-paket',
    ]);
  });

  it('recognizes ICOA upgrade slugs', () => {
    expect(isIcoaUpgradeSlug('ld-icoa-party-paket')).toBe(true);
    expect(isIcoaUpgradeSlug('jbl-partybox-300-320')).toBe(false);
  });

  it('keeps upgraded selection when page default is an older tier', () => {
    // Bug: on party-paket page, after upgrading to club-paket the page CTA
    // (wired to party-paket) must not make party-paket win again.
    const selected = getSelectedIcoaSlug(['ld-icoa-club-paket'], 'ld-icoa-party-paket');
    expect(selected).toBe('ld-icoa-club-paket');
  });

  it('keeps downgraded selection when page default is a higher tier', () => {
    const selected = getSelectedIcoaSlug(['ld-icoa-top-paar'], 'ld-icoa-club-paket');
    expect(selected).toBe('ld-icoa-top-paar');
  });

  it('falls back to page default when no ICOA tier is in cart', () => {
    const selected = getSelectedIcoaSlug(['jbl-partybox-300-320'], 'ld-icoa-party-paket');
    expect(selected).toBe('ld-icoa-party-paket');
  });

  it('detects stale page add-to-wishlist events that would revert the upgrade', () => {
    expect(shouldReapplyIcoaSelection('ld-icoa-party-paket', 'ld-icoa-club-paket')).toBe(true);
    expect(shouldReapplyIcoaSelection('ld-icoa-club-paket', 'ld-icoa-club-paket')).toBe(false);
    expect(shouldReapplyIcoaSelection('jbl-partybox-300-320', 'ld-icoa-club-paket')).toBe(false);
  });
});
