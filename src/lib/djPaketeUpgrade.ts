export const DJ_PAKET_UPGRADE_GROUP = [
  'djpaket-icoa-tops',
  'djpaket-fildern',
  'djpaket-icoa-21',
  'djpaket-icoa-22',
] as const;

export type DjPaketUpgradeSlug = (typeof DJ_PAKET_UPGRADE_GROUP)[number];

export function isDjPaketUpgradeSlug(slug: string): slug is DjPaketUpgradeSlug {
  return (DJ_PAKET_UPGRADE_GROUP as readonly string[]).includes(slug);
}

export function getSelectedDjPaketSlug(
  cartSlugs: string[],
  fallbackSlug: DjPaketUpgradeSlug,
): DjPaketUpgradeSlug {
  return DJ_PAKET_UPGRADE_GROUP.find((slug) => cartSlugs.includes(slug)) ?? fallbackSlug;
}

export function shouldReapplyDjPaketSelection(
  eventSlug: string,
  selectedSlug: DjPaketUpgradeSlug,
): boolean {
  return isDjPaketUpgradeSlug(eventSlug) && eventSlug !== selectedSlug;
}
