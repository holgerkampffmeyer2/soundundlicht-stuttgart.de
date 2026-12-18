import { describe, it, expect } from 'vitest';
import { getRecommendation, formatPersonsLabel, RECHNER_PRODUCTS } from './anlagenRechner';

describe('anlagenRechner', () => {
  it('returns JBL for small music parties', () => {
    const r = getRecommendation(20, 'musik');
    expect(r.primary.slug).toBe('jbl-partybox-300-320');
    expect(r.alternative?.slug).toBe('partypaket-stuttgart');
  });

  it('returns Partypaket around 40 persons (music)', () => {
    const r = getRecommendation(40, 'musik');
    expect(r.primary.slug).toBe('partypaket-stuttgart');
  });

  it('returns ICOA Partypaket XL for 80 persons music', () => {
    const r = getRecommendation(80, 'musik');
    expect(r.primary.slug).toBe('ld-icoa-party-paket');
  });

  it('returns ICOA Club-Paket for 150 persons music', () => {
    const r = getRecommendation(150, 'musik');
    expect(r.primary.slug).toBe('ld-icoa-club-paket');
  });

  it('returns MAUI for elegant/rede events mid-size', () => {
    const r = getRecommendation(100, 'rede');
    expect(r.primary.slug).toBe('ld-maui-28g3');
  });

  it('returns ICOA Top-Paar for small speech setups', () => {
    const r = getRecommendation(40, 'rede');
    expect(r.primary.slug).toBe('ld-icoa-top-paar');
  });

  it('returns Akku-Party-Paket for outdoor without power up to 80', () => {
    const r = getRecommendation(60, 'outdoor');
    expect(r.primary.slug).toBe('akku-party-paket');
    expect(r.note).toBeTruthy();
  });

  it('returns ICOA option with power note for larger outdoor events', () => {
    const r = getRecommendation(120, 'outdoor');
    expect(r.primary.slug).toBe('ld-icoa-party-paket');
    expect(r.note).toMatch(/Strom|230|Powerstation/);
  });

  it('returns ICOA Club-Paket for very large outdoor events', () => {
    const r = getRecommendation(180, 'outdoor');
    expect(r.primary.slug).toBe('ld-icoa-club-paket');
    expect(r.note).toMatch(/Strom|230/);
  });

  it('clamps out-of-range values', () => {
    expect(getRecommendation(1, 'musik').primary.slug).toBe('jbl-partybox-300-320');
    expect(getRecommendation(999, 'musik').primary.slug).toBe('ld-icoa-club-paket');
  });

  it('formats person label', () => {
    expect(formatPersonsLabel(50)).toBe('50 Personen');
  });

  it('uses real product metadata', () => {
    const r = getRecommendation(100, 'musik');
    expect(r.primary.price).toMatch(/^ab \d+€/);
    expect(r.primary.detailPage.startsWith('/vermietung/')).toBe(true);
    expect(RECHNER_PRODUCTS[r.primary.slug]).toBeDefined();
  });
});
