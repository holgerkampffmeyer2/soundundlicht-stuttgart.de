# SEO-Richtlinien

## JSON-LD pro Seitentyp

- Landing (`/`): `Service` (general), `OfferCatalog` (Pakete & Einzelgeräte, `ab`-Preise), `FAQPage` (manuell via `faqJsonLd`)
- Vermietung (`/vermietung/`): `Service`, `FAQPage` (manuell)
- City-Seite (`/<stadt>/`): `Service` mit `areaServed: { City: "<Stadt>" }` + `provider: LocalBusiness`
- Produktseite (`/vermietung/<produkt>/`): `Service`, `FAQPage` (via `getFaqsForPage('<produkt-slug>')`) — bewusst **kein** `Product`
- Ratgeber-Artikel (`/ratgeber/<slug>/`): `Article` (via `articleJsonLd`), `BreadcrumbList`, `FAQPage` aus den Frontmatter-FAQs — bewusst **kein** `Product`
- Ratgeber-Hub (`/ratgeber/`): `BreadcrumbList`, `CollectionPage` mit `ItemList` der Artikel

## Open Graph & Twitter Cards

Alle Seiten übergeben ihr Motiv als WebP an `Layout.astro`. Twitter/X und LinkedIn
zeigen WebP in Link-Previews häufig nicht an. Deshalb erzeugt
`scripts/generate-og-images.mjs` nach dem statischen Build für jedes eindeutige Motiv
ein 1200×630-JPEG (Cover-Crop via Sharp) unter `dist/og/` und schreibt `og:image`
sowie `twitter:image` in den gebauten HTML-Dateien auf die JPEG-URL um.

Der Schritt läuft in `pnpm run build`, `build:full` und `build:full-with-images`;
`pnpm run og:images` führt ihn einzeln aus. Neue Seiten brauchen keine Pflege: Der
Generator liest die fertigen Meta-Tags und bricht ab, wenn ein Nicht-JPEG/PNG-Bild
übrig bleibt.

## Regeln

- **Preise**: immer `"ab XX€"` als Text, nie fester Betrag in `price`
- **Einstiegspreise**: Landing-, Kategorie- und Teaser-Flächen sowie Pagefind-Metadaten zeigen mindestens `"ab 50€"` (`MIN_ORDER_VALUE` in `src/lib/pricing.ts`). Einzelgeräte unter 50€ behalten ihren Gerätepreis, tragen im YAML `isAddon: true` und werden sichtbar als „Zusatzgerät“ gekennzeichnet.
- **FAQ-Helper**: `getFaqsForPage(pageId)` aus `lib/faqUtils` — filtert FAQs per `pages[]`-Array. FAQPage-JSON-LD wird manuell in jeder Seite gebaut.
- **Slug-Convention**: City = `<stadt>.astro`, Produkt = `vermietung/<produkt-slug>.astro`, Ratgeber = `src/content/ratgeber/<slug>.md`
- **Title-Pattern**: `"<Keyword> mieten in <Stadt> | Sound & Licht Stuttgart"`; Ratgeber-Titel kurz ohne Brand-Suffix (Brand kommt über `og:site_name`)
- **Datenquellen**: Produktdaten aus `src/content/products/*.yml`, FAQs aus `src/data/faqs.json`
- **Ich-Perspektive** in allem User-Facing-Text («du … bei mir»), nur `impressum.astro` bleibt «Wir»

## Keyword-Aufteilung 2026

Die 21 City-Seiten tragen je ein eigenes Stadt-Longtail via `primaryKeyword`, `seoTitle` und `metaDescription` (`src/data/cities.json`). Google bestraft austauschbare Seiten mit nur variiertem Stadtnamen: Deshalb müssen Hero-Prosa, Einzeltechnik-Begründung, Areas-Intro und mindestens zwei FAQs pro Stadt inhaltlich verschieden sein.

Die sechs Stuttgart-Headterms werden ausschließlich auf technischen Landingpages optimiert:

| URL | Primärkeyword |
| --- | --- |
| `/vermietung/pakete` | Pakete mieten in Stuttgart |
| `/vermietung/musikanlage` | Musikanlage mieten in Stuttgart |
| `/vermietung/lautsprecher` | Lautsprecher mieten in Stuttgart |
| `/vermietung/pa-anlage` | PA Anlage mieten in Stuttgart |
| `/vermietung/dj-equipment` | DJ Equipment mieten in Stuttgart |
| `/vermietung/partylicht` | Partylicht mieten in Stuttgart |

`Musikbox mieten` ist ein Synonym auf `/vermietung/jbl-partybox-300-320` und bekommt keine eigene URL.

## Stufenstrategie für City-Keywords (Town / Einzugsgebiet / FAQ)

Nicht jede Ortschaft bekommt eine eigene Stadtseite (Doorway-Risiko). Die Abdeckung erfolgt in drei Stufen,
jeweils aus Abhol-Perspektive (Kunden holen in der Magellanstraße 4, 70771 Echterdingen ab – KEINE
Werbung für Lieferung/Aufbau):

1. **Stufe 1 – eigene City-Seite** (`src/pages/[city].astro` + Eintrag in `src/data/cities.json`): nur für Einzugsstädte mit relevantem
   Suchvolumen (aktuell 21 Seiten, u. a. stuttgart, esslingen, fellbach, herrenberg, winnenden,
   backnang, metzingen, göppingen, ostfildern). Kriterien: ausreichende Distanz/Ortsgröße UND eigenständiger
   Keyword-Bedarf («Partybox mieten <Stadt>»).
2. **Stufe 2 – Einzugsgebiet-Sektion** (`CityAreas`-Komponente + `areas[]` in `src/data/cities.json`):
   für Stadtteile und Nachbarorte ohnehin vorhandener Seiten (z. B. Degerloch, Möhringen, Vaihingen,
   Plieningen unter `stuttgart`). Entfernung ist IMMER die Distanz bis zur Abholung in Echterdingen.
3. **Stufe 3 – FAQ-Paare** (`src/data/faqs.json`): «Wie weit ist Echterdingen von X entfernt?» /
   «Wie komme ich von X zur Abholung?» pro Ort, gemappt auf die benachbarte(n) City-Seite(n) via `pages[]`.

Stuttgarter Stadtteile werden NICHT als eigene Seiten umgesetzt (kein zusätzlicher öffentlicher
Verleih in Stadtteilsuche abdeckbar + Doorway-Risiko), sondern nur Stufe 2 + 3.

Nicht vergessen: nach neuem Seiten-Rollout `pnpm run build:full` + `pnpm run indexnow-submit`.

## SEO-Audit-Prozess (4 Phasen)

Quelle: `seo-optimizer` Skill. Strikte Reihenfolge einhalten — jede Phase erst abschließen, wenn die STOP-Kriterien erfüllt sind.

### Phase 1: Technisches Audit

1. Seite crawlen (Screaming Frog, Sitebulb oder eigenes Script über `urllist.txt`)
2. `robots.txt` und XML-Sitemap validieren
3. Crawl-Fehler, Redirect-Chains und tote Links identifizieren
4. Canonicals und Duplicate-Content-Handling prüfen
5. Mobile-Friendliness und responsives Design bewerten
6. HTTPS und Mixed Content prüfen
7. Lade-Performance bewerten (Core Web Vitals)

> **STOP — Keine Phase 2, bis die Audit-Findings dokumentiert und priorisiert sind.**

### Phase 2: On-Page-Optimierung

1. Title-Tags prüfen (unique, 50–60 Zeichen, Keyword vorne)
2. Meta-Descriptions reviewen (unique, 150–160 Zeichen, klarer CTA)
3. Überschriften-Hierarchie analysieren (genau ein H1, logische H2–H6)
4. Image-Alt-Texte und Dateinamen optimieren
5. Interne Verlinkung und Anchor-Texte reviewen
6. URL-Struktur prüfen (kurz, beschreibend, mit Bindestrichen)
7. Open-Graph- und Twitter-Card-Tags validieren

> **STOP — Keine Phase 3, bis die On-Page-Änderungen umgesetzt und verifiziert sind.**

### Phase 3: Strukturierte Daten (JSON-LD)

1. Passende Schema.org-Typen je Seitentyp identifizieren (vgl. oben)
2. JSON-LD implementieren (`Service`, `FAQPage`, `OfferCatalog`, …) — kein `Product`
3. Mit Google Rich Results Test validieren
4. Rich-Snippet-Tauglichkeit testen
5. Search Console auf Structured-Data-Fehler überwachen

> **STOP — Keine Phase 4, bis die strukturierten Daten die Validierung bestehen.**

### Phase 4: Monitoring & Iteration

1. Google Search Console einrichten
2. Core Web Vitals über die Zeit tracken
3. Indexierungs-Status und Coverage überwachen
4. Such-Performance reviewen (Clicks, Impressions, CTR, Position)
5. Alerts für Crawl-Fehler und Ranking-Abstürze einrichten
