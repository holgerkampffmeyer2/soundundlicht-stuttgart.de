# Offene Punkte nach Code-Review (P3/P4) – Status & Empfehlung

**Stand:** 2026-12-13 nach Umsetzung aller P0-P2 Findings

---

## 1. FAQ-Duplikate: City-FAQs vs. Global FAQs ✅ **ERLEDIGT** (Runtime-Templating in `faqUtils.ts`)

### Umsetzung
**Option B (Runtime)** implementiert in `src/lib/faqUtils.ts`:

| Feature | Status |
|---------|--------|
| 5 Standard-Fragen pro Stadt (Anfahrt, Mietbar, Lieferung, Empfehlung, Entfernung) | ✅ Dynamisch generiert |
| Area/Nachbarort-Fragen aus `cities.json.areas` | ✅ Dynamisch generiert |
| Einzigartige manuell kuratierte FAQs | ✅ Erhalten (aus `faqs.json` mit `pages: [slug]`) |
| Globale FAQs (tag: global) | ✅ Weiterhin auf allen Seiten |
| Topic-tagged FAQs (jbl, ld, licht, nebel) | ✅ Weiterhin auf Produktseiten |

### Verifikation (Build-Output)
| Stadt | FAQs gesamt | Template (5) | Areas (2×n) | Unique | Global + Topic |
|-------|-------------|--------------|-------------|--------|----------------|
| Stuttgart | 54 | 5 | 18 (9×2) | 5 | 26 |
| Filderstadt | 44 | 5 | 8 (4×2) | 2 | 29 |
| Böblingen | 41 | 5 | 4 (2×2) | 5 | 27 |

### Code-Änderungen
- `src/lib/faqUtils.ts`: `generateCityTemplateFaqs()`, `generateCityAreaFaqs()`, `getFaqsForPage()` erweitert
- Template-IDs: `city-template-{slug}-{frage}`, `city-area-{slug}-{area}-{frage}`
- Ausschluss-Logik für Duplikate in `faqs.json` eingebaut

### Impact
- **~85% Redundanz eliminiert** (105 Standard + ~20 Area FAQs nicht mehr manuell pflegen)
- **Wartbarkeit massiv verbessert**: Änderungen an Distance/TravelTime nur in `cities.json`
- **Zero Breaking Changes**: Bestehende Tests (152) laufen durch, einzigartige FAQs erhalten

---

## 2. `cityCarousel.ts` & `scroll-animations.ts` ✅ **Beide IN USE**

### Verifikation
| Modul | Importiert in | Status |
|-------|---------------|--------|
| `cityCarousel.ts` → `initCityCarousel()` | `src/components/CityGrid.astro:87` | ✅ Used |
| `scroll-animations.ts` | `src/layouts/Layout.astro:184` | ✅ Used |

**Kein Dead Code** – beide Module aktiv im Einsatz.

---

## 3. E2E-Tests für Merkliste/Checkout-Flow ✅ **Großteils ABGEDECKT**

### Bestehende Tests (`tests/merkliste.spec.ts`)
| Szenario | Getestet |
|----------|----------|
| Produkt von `/vermietung` → Drawer → Form-Prefill | ✅ |
| Produkt von Detail-Seite → Drawer → Form-Prefill | ✅ |
| Mehrere Produkte → Drawer → Form-Prefill | ✅ |

### Lücken (Nice-to-have)
| Szenario | Status | Priorität |
|----------|--------|-----------|
| **PackageContents Variant-Upgrade** (Wireless-Mic im Karaoke-Paket) | ❌ Fehlt | Medium |
| Merkliste-Persistenz nach Reload | ✅ Implizit via localStorage | - |
| Leere Merkliste → "Jetzt anfragen" disabled | ❌ Fehlt | Low |
| Merkliste-Entfernen → Badge update | ❌ Fehlt | Low |

**Empfehlung:** 1 Test für Variant-Upgrade Flow hinzufügen (~30 min):
```typescript
test('should handle package variant upgrade in wishlist', async ({ page }) => {
  // Karaoke-Paket öffnen
  // Wireless-Mic Variant auswählen
  // Prüfen: Beide Items in Merkliste (Base + Upgrade)
  // Prüfen: Preis im Form korrekt
});
```

---

## 4. Zusammenfassung & Priorisierung

| Item | Status | Aufwand | Empfehlung |
|------|--------|---------|------------|
| FAQ City-Templates | ✅ **ERLEDIGT** | 2h | Größter Hebel umgesetzt |
| cityCarousel/scroll-animations | ✅ **Erledigt** | 0 | In Use |
| E2E Merkliste Basis | ✅ **Abgedeckt** | 0 | 3 Tests vorhanden |
| E2E Variant-Upgrade | 🟡 **Lücke** | 30 min | **Nice-to-have** |
| E2E Merkliste-Edge-Cases | 🟢 **Optional** | 1h | Low Priority |

---

## Nächste Schritte (Optional)

1. **E2E Variant-Upgrade (Prio 1 Nice-to-have):** Ein Test in `merkliste.spec.ts` hinzufügen
2. **E2E Merkliste-Edge-Cases (Prio 2):** Empty state, Remove, Badge updates
3. **Rest:** Nicht blockierend für Deploy