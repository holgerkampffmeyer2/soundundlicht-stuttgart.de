/**
 * Zentrale Preisregeln für den Verleih.
 *
 * Einzelgeräte dürfen unter 50 € kosten, sind dann aber Zusatzgeräte:
 * Der Mindestbestellwert pro Mietvorgang liegt bei 50 €.
 */
export const MIN_ORDER_VALUE = 50;

export interface PricedProduct {
  priceValue?: number;
  isAddon?: boolean;
}

/**
 * Zusatzgeräte sind explizit im Produkt markiert (`isAddon: true`).
 * Der Preis-Fallback verhindert, dass ein Gerät unter dem Mindestbestellwert
 * ohne Kennzeichnung im Katalog landet.
 */
export function isAddon(product: PricedProduct): boolean {
  if (product.isAddon === true) return true;
  return typeof product.priceValue === 'number' && product.priceValue < MIN_ORDER_VALUE;
}

/** Fehlbetrag bis zum Mindestbestellwert – 0, sobald die Summe erreicht ist. */
export function missingToMinimum(sum: number): number {
  return Math.max(0, MIN_ORDER_VALUE - sum);
}

export function formatEuro(value: number): string {
  return `${value}€`;
}
