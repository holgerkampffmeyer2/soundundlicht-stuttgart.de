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

export const DJ_PAKET_UPGRADE_PRODUCTS: Record<DjPaketUpgradeSlug, {
  title: string;
  price: string;
  priceValue: number;
  image: string;
}> = {
  'djpaket-icoa-tops': {
    title: 'DJ-Paket Fildern – 2× ICOA 12 A',
    price: 'ab 180€ / Tag',
    priceValue: 180,
    image: '/img/vermietung/djpaket.webp',
  },
  'djpaket-fildern': {
    title: 'DJ-Paket Fildern – 2× LD Maui 28 G3',
    price: 'ab 200€ / Tag',
    priceValue: 200,
    image: '/img/vermietung/djpaket.webp',
  },
  'djpaket-icoa-21': {
    title: 'DJ-Paket Fildern – 2× ICOA 12 A + 1× ICOA SUB 15 A',
    price: 'ab 220€ / Tag',
    priceValue: 220,
    image: '/img/vermietung/djpaket.webp',
  },
  'djpaket-icoa-22': {
    title: 'DJ-Paket Fildern – 2× ICOA 12 A + 2× ICOA SUB 15 A',
    price: 'ab 240€ / Tag',
    priceValue: 240,
    image: '/img/vermietung/djpaket.webp',
  },
};
