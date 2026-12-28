export interface PackageVariantDetail {
  title: string;
  price: string;
  priceValue: number;
  image: string;
  highlight?: string;
  contentName?: string;
  contentDetailPage?: string;
}

export const KARAOKE_UPGRADE_GROUP = ['karaoke-paket', 'karaoke-paket-wireless'] as const;
export type KaraokeUpgradeSlug = (typeof KARAOKE_UPGRADE_GROUP)[number];

export const KARAOKE_UPGRADE_PRODUCTS: Record<KaraokeUpgradeSlug, {
  title: string;
  price: string;
  priceValue: number;
  image: string;
  highlight: string;
  contentName: string;
  contentDetailPage: string;
}> = {
  'karaoke-paket': {
    title: 'Karaoke-Paket – 2× Kabelmikrofon',
    price: 'ab 130€ / Tag',
    priceValue: 130,
    image: '/img/vermietung/karaoke-paket-hero.webp',
    highlight: '2× Kabelmikrofon für Duette und Gesangseinlagen',
    contentName: '2× Kabelmikrofon inklusive XLR-Kabel',
    contentDetailPage: '/vermietung/mikrofon-mischpult#mikrofon',
  },
  'karaoke-paket-wireless': {
    title: 'Karaoke-Paket – 2× Funkmikrofon',
    price: 'ab 140€ / Tag',
    priceValue: 140,
    image: '/img/vermietung/karaoke-paket-hero.webp',
    highlight: '2× JBL Funkmikrofone für kabelloses Singen und Moderieren',
    contentName: '2× JBL PartyBox Wireless Mics',
    contentDetailPage: '/vermietung/jbl-partybox-wireless-mic',
  },
};

export const VERANSTALTUNGSPAKET_UPGRADE_GROUP = [
  'veranstaltungspaket-icoa-tops',
  'veranstaltungspaket-stuttgart',
  'veranstaltungspaket-icoa-21',
  'veranstaltungspaket-icoa-22',
] as const;
export type VeranstaltungspaketUpgradeSlug = (typeof VERANSTALTUNGSPAKET_UPGRADE_GROUP)[number];

export const VERANSTALTUNGSPAKET_UPGRADE_PRODUCTS: Record<VeranstaltungspaketUpgradeSlug, {
  title: string;
  price: string;
  priceValue: number;
  image: string;
  sound: string;
  highlight: string;
  contentName: string;
  contentDetailPage: string;
}> = {
  'veranstaltungspaket-icoa-tops': {
    title: 'Veranstaltungspaket – 2× ICOA 12 A',
    price: 'ab 180€ / Tag',
    priceValue: 180,
    image: '/img/vermietung/veranstaltungspaket.webp',
    sound: '2× LD Systems ICOA 12 A Topteile',
    highlight: '2× LD Systems ICOA 12 A Topteile für klare Sprache und Musik',
    contentName: '2× LD Systems ICOA 12 A Topteile',
    contentDetailPage: '/vermietung/ld-systems-icoa-series#ld-icoa-12-a',
  },
  'veranstaltungspaket-stuttgart': {
    title: 'Veranstaltungspaket – 2× LD Maui 28 G3',
    price: 'ab 200€ / Tag',
    priceValue: 200,
    image: '/img/vermietung/veranstaltungspaket.webp',
    sound: '2× LD Maui 28 G3 Säulensystem',
    highlight: 'LD Maui 28 G3 Säulensystem für gleichmäßige Beschallung',
    contentName: '2× LD Maui 28 G3 Säulensystem',
    contentDetailPage: '/vermietung/ld-maui-28g3',
  },
  'veranstaltungspaket-icoa-21': {
    title: 'Veranstaltungspaket – 2× ICOA 12 A + 1× ICOA SUB 15 A',
    price: 'ab 220€ / Tag',
    priceValue: 220,
    image: '/img/vermietung/veranstaltungspaket.webp',
    sound: '2× LD Systems ICOA 12 A + 1× ICOA SUB 15 A',
    highlight: '2× ICOA 12 A mit 1× ICOA SUB 15 A für mehr Bassreserve',
    contentName: '2× LD Systems ICOA 12 A + 1× ICOA SUB 15 A',
    contentDetailPage: '/vermietung/ld-icoa-party-paket',
  },
  'veranstaltungspaket-icoa-22': {
    title: 'Veranstaltungspaket – 2× ICOA 12 A + 2× ICOA SUB 15 A',
    price: 'ab 240€ / Tag',
    priceValue: 240,
    image: '/img/vermietung/veranstaltungspaket.webp',
    sound: '2× LD Systems ICOA 12 A + 2× ICOA SUB 15 A',
    highlight: '2× ICOA 12 A mit 2× ICOA SUB 15 A für maximale Bassreserve',
    contentName: '2× LD Systems ICOA 12 A + 2× ICOA SUB 15 A',
    contentDetailPage: '/vermietung/ld-icoa-club-paket',
  },
};
