// @vitest-environment node
import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { getCart, addItem, removeItem, clearCart, getItemCount, replaceExclusiveGroup } from './merklisteStore';

const STORAGE_KEY = 'sls_merkliste';

function createStorageMock(): Storage {
  const store: Record<string, string> = {};
  return {
    getItem: (key: string) => store[key] ?? null,
    setItem: (key: string, value: string) => { store[key] = String(value); },
    removeItem: (key: string) => { delete store[key]; },
    clear: () => { for (const key of Object.keys(store)) delete store[key]; },
    get length() { return Object.keys(store).length; },
    key: (index: number) => Object.keys(store)[index] ?? null,
  } as Storage;
}

beforeEach(() => {
  const mock = createStorageMock();
  const globals = globalThis as Record<string, unknown>;
  globals.window = { localStorage: mock };
  globals.localStorage = mock;
});

afterEach(() => {
  const globals = globalThis as Record<string, unknown>;
  delete globals.window;
  delete globals.localStorage;
});

describe('[REQ-MERKLISTE-01] merklisteStore', () => {

  it('should initialize with empty merkliste', () => {
    const cart = getCart();
    expect(cart).toEqual({
      items: [],
      lastUpdated: expect.any(Number)
    });
  });

  it('should add item to merkliste', () => {
    addItem('jbl-partybox-300-320');
    const cart = getCart();
    expect(cart.items).toHaveLength(1);
    expect(cart.items[0]).toMatchObject({
      slug: 'jbl-partybox-300-320',
      addedAt: expect.any(Number)
    });
    expect(getItemCount()).toBe(1);
  });

  it('should not add duplicate item', () => {
    addItem('jbl-partybox-300-320');
    addItem('jbl-partybox-300-320');
    const cart = getCart();
    expect(cart.items).toHaveLength(1);
  });

  it('should remove item completely', () => {
    addItem('jbl-partybox-300-320');
    addItem('behringer-x32');
    removeItem('jbl-partybox-300-320');
    const cart = getCart();
    expect(cart.items).toHaveLength(1);
    expect(cart.items[0].slug).toBe('behringer-x32');
    expect(getItemCount()).toBe(1);
  });

  it('should clear merkliste', () => {
    addItem('jbl-partybox-300-320');
    addItem('behringer-x32');
    clearCart();
    expect(getItemCount()).toBe(0);
    expect(localStorage.getItem(STORAGE_KEY)).toBeNull();
  });

  it('should persist merkliste to localStorage', () => {
    addItem('jbl-partybox-300-320');
    const stored = localStorage.getItem(STORAGE_KEY);
    expect(stored).not.toBeNull();
    const parsed = JSON.parse(stored!);
    expect(parsed.items).toHaveLength(1);
    expect(parsed.items[0].slug).toBe('jbl-partybox-300-320');
  });

  it('should reject invalid cart structure (not an object)', () => {
    localStorage.setItem(STORAGE_KEY, '"just a string"');
    const cart = getCart();
    expect(cart.items).toEqual([]);
  });

  it('should reject invalid cart with missing items array', () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ lastUpdated: Date.now() }));
    const cart = getCart();
    expect(cart.items).toEqual([]);
  });

  it('should reject invalid cart items (missing slug)', () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ items: [{ quantity: 1 }], lastUpdated: Date.now() }));
    const cart = getCart();
    expect(cart.items).toEqual([]);
  });

  it('should accept cart items without quantity field', () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ items: [{ slug: 'test' }], lastUpdated: Date.now() }));
    const cart = getCart();
    expect(cart.items).toHaveLength(1);
    expect(cart.items[0].slug).toBe('test');
  });

  it('should clear expired merkliste (>24h old)', () => {
    const old = Date.now() - 25 * 60 * 60 * 1000;
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ items: [{ slug: 'jbl-partybox-300-320', addedAt: old }], lastUpdated: old }));
    const cart = getCart();
    expect(cart.items).toEqual([]);
    expect(localStorage.getItem(STORAGE_KEY)).toBeNull();
  });

  it('should keep valid merkliste within 24h', () => {
    const recent = Date.now() - 60 * 60 * 1000;
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ items: [{ slug: 'jbl-partybox-300-320', addedAt: recent }], lastUpdated: recent }));
    const cart = getCart();
    expect(cart.items).toHaveLength(1);
    expect(cart.items[0].slug).toBe('jbl-partybox-300-320');
  });

  it('[REQ-MERKLISTE-ICOA-UPGRADE] should replace other ICOA packages when adding one from the upgrade group', () => {
    addItem('ld-icoa-top-paar');
    addItem('ld-icoa-party-paket');
    const cart = getCart();
    expect(cart.items.map((i) => i.slug)).toEqual(['ld-icoa-party-paket']);
  });

  it('[REQ-MERKLISTE-ICOA-UPGRADE] should keep only the latest ICOA package across full upgrade path', () => {
    addItem('ld-icoa-top-paar');
    addItem('ld-icoa-party-paket');
    addItem('ld-icoa-club-paket');
    const cart = getCart();
    expect(cart.items.map((i) => i.slug)).toEqual(['ld-icoa-club-paket']);
  });

  it('[REQ-MERKLISTE-ICOA-UPGRADE] should not affect unrelated items when swapping ICOA packages', () => {
    addItem('jbl-partybox-300-320');
    addItem('ld-icoa-top-paar');
    addItem('ld-icoa-club-paket');
    const cart = getCart();
    expect(cart.items.map((i) => i.slug).sort()).toEqual(['jbl-partybox-300-320', 'ld-icoa-club-paket']);
  });

  it('[REQ-MERKLISTE-ICOA-UPGRADE] should also replace when downgrading within the upgrade group', () => {
    addItem('ld-icoa-club-paket');
    addItem('ld-icoa-top-paar');
    const cart = getCart();
    expect(cart.items.map((i) => i.slug)).toEqual(['ld-icoa-top-paar']);
  });

  it('[REQ-MERKLISTE-DJ-UPGRADE] should replace DJ sound variants exclusively', () => {
    addItem('djpaket-icoa-tops');
    addItem('djpaket-fildern');
    addItem('djpaket-icoa-21');
    addItem('djpaket-icoa-22');
    const cart = getCart();
    expect(cart.items.map((i) => i.slug)).toEqual(['djpaket-icoa-22']);
  });

  it('[REQ-MERKLISTE-DJ-UPGRADE] should keep unrelated wishlist items', () => {
    addItem('jbl-partybox-300-320');
    addItem('djpaket-fildern');
    addItem('djpaket-icoa-21');
    const cart = getCart();
    expect(cart.items.map((i) => i.slug).sort()).toEqual(['djpaket-icoa-21', 'jbl-partybox-300-320']);
  });

  it('[REQ-MERKLISTE-DJ-UPGRADE] should atomically replace every DJ variant including Maui', () => {
    addItem('djpaket-icoa-22');
    replaceExclusiveGroup('djpaket-fildern', [
      'djpaket-icoa-tops',
      'djpaket-fildern',
      'djpaket-icoa-21',
      'djpaket-icoa-22',
    ]);
    const cart = getCart();
    expect(cart.items.map((i) => i.slug)).toEqual(['djpaket-fildern']);
  });

  it('[REQ-MERKLISTE-KARAOKE-UPGRADE] should replace cable microphones with wireless microphones', () => {
    addItem('karaoke-paket');
    addItem('karaoke-paket-wireless');
    const cart = getCart();
    expect(cart.items.map((i) => i.slug)).toEqual(['karaoke-paket-wireless']);
  });

  it('[REQ-MERKLISTE-VERANSTALTUNG-UPGRADE] should replace only the selected sound variant', () => {
    addItem('veranstaltungspaket-stuttgart');
    addItem('veranstaltungspaket-icoa-22');
    const cart = getCart();
    expect(cart.items.map((i) => i.slug)).toEqual(['veranstaltungspaket-icoa-22']);
  });
});
