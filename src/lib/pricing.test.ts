// @vitest-environment node
import { describe, it, expect } from 'vitest';
import { MIN_ORDER_VALUE, isAddon, missingToMinimum, formatEuro } from './pricing';

describe('[REQ-PRICING-01] Mindestbestellwert', () => {
  it('ist 50€', () => {
    expect(MIN_ORDER_VALUE).toBe(50);
  });

  it('meldet keinen Fehlbetrag, sobald die Summe erreicht ist', () => {
    expect(missingToMinimum(50)).toBe(0);
    expect(missingToMinimum(80)).toBe(0);
  });

  it('berechnet den Fehlbetrag unterhalb des Mindestbestellwerts', () => {
    expect(missingToMinimum(20)).toBe(30);
    expect(missingToMinimum(0)).toBe(50);
  });
});

describe('[REQ-PRICING-02] Zusatzgeräte', () => {
  it('erkennt explizit markierte Zusatzgeräte', () => {
    expect(isAddon({ isAddon: true, priceValue: 20 })).toBe(true);
  });

  it('erkennt Geräte unter dem Mindestbestellwert auch ohne Flag', () => {
    expect(isAddon({ priceValue: 20 })).toBe(true);
  });

  it('behandelt Geräte ab 50€ nicht als Zusatzgerät', () => {
    expect(isAddon({ priceValue: 50 })).toBe(false);
    expect(isAddon({ priceValue: 120 })).toBe(false);
    expect(isAddon({})).toBe(false);
  });

  it('formatiert Preise als ab-Text', () => {
    expect(formatEuro(50)).toBe('50€');
  });
});
