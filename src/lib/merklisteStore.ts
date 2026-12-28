const STORAGE_KEY = 'sls_merkliste';

interface MerklisteItem {
  slug: string;
  addedAt: number;
}

interface MerklisteData {
  items: MerklisteItem[];
  lastUpdated: number;
}

const ONE_DAY = 24 * 60 * 60 * 1000;

const EXCLUSIVE_GROUPS: string[][] = [
  ['ld-icoa-top-paar', 'ld-icoa-party-paket', 'ld-icoa-club-paket'],
  ['djpaket-icoa-tops', 'djpaket-fildern', 'djpaket-icoa-21', 'djpaket-icoa-22'],
  ['karaoke-paket', 'karaoke-paket-wireless'],
  ['veranstaltungspaket-icoa-tops', 'veranstaltungspaket-stuttgart', 'veranstaltungspaket-icoa-21', 'veranstaltungspaket-icoa-22'],
];

function exclusiveSiblings(slug: string): string[] {
  for (const group of EXCLUSIVE_GROUPS) {
    if (group.includes(slug)) return group.filter((s) => s !== slug);
  }
  return [];
}

function hasLocalStorage(): boolean {
  return typeof window !== 'undefined' && typeof window.localStorage !== 'undefined';
}

function emptyMerkliste(): MerklisteData {
  return { items: [], lastUpdated: Date.now() };
}

function isValidMerkliste(data: unknown): data is MerklisteData {
  if (!data || typeof data !== 'object') return false;
  const d = data as Record<string, unknown>;
  if (!Array.isArray(d.items)) return false;
  if (typeof d.lastUpdated !== 'number') return false;
  for (const item of d.items) {
    if (!item || typeof item !== 'object' || typeof (item as MerklisteItem).slug !== 'string') return false;
  }
  return true;
}

function loadMerkliste(): MerklisteData {
  if (!hasLocalStorage()) return emptyMerkliste();

  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      const data: unknown = JSON.parse(stored);
      if (!isValidMerkliste(data)) {
        localStorage.removeItem(STORAGE_KEY);
        return emptyMerkliste();
      }
      if (Date.now() - data.lastUpdated > ONE_DAY) {
        localStorage.removeItem(STORAGE_KEY);
        return emptyMerkliste();
      }
      return data;
    }
  } catch (e) {
    console.warn('Failed to parse merkliste from localStorage', e);
  }
  return emptyMerkliste();
}

function saveMerkliste(data: MerklisteData): void {
  if (!hasLocalStorage()) return;

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (e) {
    console.error('Failed to save merkliste to localStorage', e);
  }
}

export function getCart(): MerklisteData {
  const data = loadMerkliste();
  return { ...data, items: [...data.items] };
}

export function addItem(slug: string): void {
  if (!slug || typeof slug !== 'string') return;
  const data = loadMerkliste();
  const siblings = exclusiveSiblings(slug);
  const hadSibling = siblings.length > 0 && data.items.some((item) => siblings.includes(item.slug));
  if (hadSibling) {
    data.items = data.items.filter((item) => !siblings.includes(item.slug));
  }
  const exists = data.items.some((item) => item.slug === slug);
  if (!exists) {
    data.items.push({ slug, addedAt: Date.now() });
  }
  if (!exists || hadSibling) {
    data.lastUpdated = Date.now();
    saveMerkliste(data);
  }
}

export function replaceExclusiveGroup(selectedSlug: string, group: readonly string[]): void {
  const data = loadMerkliste();
  data.items = data.items.filter((item) => !group.includes(item.slug));
  data.items.push({ slug: selectedSlug, addedAt: Date.now() });
  data.lastUpdated = Date.now();
  saveMerkliste(data);
}

export function removeItem(slug: string): void {
  const data = loadMerkliste();
  data.items = data.items.filter(item => item.slug !== slug);

  if (data.items.length === 0) {
    if (hasLocalStorage()) localStorage.removeItem(STORAGE_KEY);
  } else {
    data.lastUpdated = Date.now();
    saveMerkliste(data);
  }
}

export function clearCart(): void {
  if (hasLocalStorage()) localStorage.removeItem(STORAGE_KEY);
}

export function getItemCount(): number {
  const data = loadMerkliste();
  return data.items.length;
}

export function hasItem(slug: string): boolean {
  const data = loadMerkliste();
  return data.items.some(item => item.slug === slug);
}

export function isCartEmpty(): boolean {
  const data = loadMerkliste();
  return data.items.length === 0;
}
