export const ICOA_UPGRADE_GROUP = [
  'ld-icoa-top-paar',
  'ld-icoa-party-paket',
  'ld-icoa-club-paket',
] as const;

export type IcoaUpgradeSlug = (typeof ICOA_UPGRADE_GROUP)[number];

export function isIcoaUpgradeSlug(slug: string): slug is IcoaUpgradeSlug {
  return (ICOA_UPGRADE_GROUP as readonly string[]).includes(slug);
}

/**
 * Returns the ICOA tier that should be considered selected.
 * Cart selection wins over the page default so an upgrade choice
 * is not reset by the page's own stale controls.
 */
export function getSelectedIcoaSlug(
  cartSlugs: string[],
  fallbackSlug: IcoaUpgradeSlug,
): IcoaUpgradeSlug {
  const selectedInCart = ICOA_UPGRADE_GROUP.find((slug) => cartSlugs.includes(slug));
  return selectedInCart ?? fallbackSlug;
}

/**
 * When an add-to-wishlist event fires for an ICOA slug that is not the
 * currently selected tier (e.g. page CTA wired to the old tier), the selected
 * tier should win.
 */
export function shouldReapplyIcoaSelection(
  eventSlug: string,
  selectedSlug: IcoaUpgradeSlug,
): boolean {
  return isIcoaUpgradeSlug(eventSlug) && eventSlug !== selectedSlug;
}
