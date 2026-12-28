import { DJ_PAKET_UPGRADE_PRODUCTS, isDjPaketUpgradeSlug } from './djPaketeUpgrade';
import {
  KARAOKE_UPGRADE_PRODUCTS,
  KARAOKE_UPGRADE_GROUP,
  VERANSTALTUNGSPAKET_UPGRADE_PRODUCTS,
  VERANSTALTUNGSPAKET_UPGRADE_GROUP,
} from './packageUpgradeData';

const STORAGE_KEY = 'sls_merkliste';
const MAX_AGE_MS = 86400000; // 24 hours

interface CartItem {
  slug: string;
  addedAt?: number;
}

interface Cart {
  items: CartItem[];
  lastUpdated?: number;
}

export interface Product {
  slug: string;
  title: string;
  price: string;
}

/**
 * Read the raw cart from localStorage, validate it, and expire if older than 24h.
 * Returns null if invalid/empty/expired.
 */
export function readRawCart(storage: Storage = localStorage): Cart | null {
  const raw = storage.getItem(STORAGE_KEY);
  if (!raw) return null;
  try {
    const cart = JSON.parse(raw);
    if (!cart || typeof cart !== 'object' || !Array.isArray(cart.items)) return null;
    if (Date.now() - (cart.lastUpdated || 0) > MAX_AGE_MS) {
      storage.removeItem(STORAGE_KEY);
      return null;
    }
    return cart as Cart;
  } catch {
    return null;
  }
}

/**
 * Build a product lookup map from the rental-catalog-data script element,
 * or from an explicit products array (for testing).
 */
export function buildProductMap(products: Product[]): Record<string, Product> {
  const map: Record<string, Product> = {};
  for (const p of products) {
    map[p.slug] = p;
  }
  return map;
}

function resolveUpgradeProduct(slug: string): { title: string; price: string } | null {
  if (isDjPaketUpgradeSlug(slug)) return DJ_PAKET_UPGRADE_PRODUCTS[slug];
  if ((KARAOKE_UPGRADE_GROUP as readonly string[]).includes(slug)) {
    return KARAOKE_UPGRADE_PRODUCTS[slug as keyof typeof KARAOKE_UPGRADE_PRODUCTS];
  }
  if ((VERANSTALTUNGSPAKET_UPGRADE_GROUP as readonly string[]).includes(slug)) {
    return VERANSTALTUNGSPAKET_UPGRADE_PRODUCTS[slug as keyof typeof VERANSTALTUNGSPAKET_UPGRADE_PRODUCTS];
  }
  return null;
}

/**
 * Format cart items into a newline-separated string for the form textarea.
 * Each line: "Title (Price)"
 */
export function formatCartItems(
  cart: Cart,
  productMap: Record<string, Product> = {}
): string {
  return cart.items
    .map((item) => {
      const upgradeProduct = resolveUpgradeProduct(item.slug);
      const prod = productMap[item.slug];
      const title = upgradeProduct ? upgradeProduct.title : prod ? prod.title : item.slug;
      const price = upgradeProduct ? upgradeProduct.price : prod ? prod.price : '';
      return `${title} (${price})`;
    })
    .join('\n');
}

/**
 * High-level: read cart from storage, resolve products, format for form.
 * Returns empty string if cart is invalid/empty.
 */
export function getCartData(
  storage: Storage = localStorage,
  productMap: Record<string, Product> = {}
): string {
  const cart = readRawCart(storage);
  if (!cart || cart.items.length === 0) return '';
  return formatCartItems(cart, productMap);
}
