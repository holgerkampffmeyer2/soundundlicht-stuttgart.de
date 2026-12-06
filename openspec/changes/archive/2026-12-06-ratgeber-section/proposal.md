# Proposal

## Why

Die Website deckt bisher vor allem kommerzielle „mieten in Stuttgart“-Suchanfragen ab. Informationsanfragen wie „Karaoke-Party planen“, „Rückkopplung Mikrofon vermeiden“ oder „Bluetooth-Latenz beim Singen“ bleiben ungenutzt. Ein Ratgeber schließt diese Lücke, liefert echten Mehrwert vor der Buchung und verlinkt Besucher kontextuell zu passender Miettechnik. Gleichzeitig entsteht eine wiederverwendbare Struktur für weitere Artikel, ohne ein CMS oder neue Dependencies einzuführen.

## What Changes

- Neue Content Collection `ratgeber` mit Markdown-Dateien unter `src/content/ratgeber/`, Zod-Schema und `draft`-Filter.
- Neue Routen: `/ratgeber` (Hub mit allen Artikeln) und `/ratgeber/[slug]` (dynamisches Artikel-Template über `getStaticPaths` + `render(entry)`).
- Erster Artikel `karaoke-party-planen` mit H1, Lead, Inhaltsverzeichnis, sechs Problem-/Lösungs-Blöcken, GFM-Checkliste und drei FAQs.
- Neue Komponenten `RatgeberArticle`, `RatgeberCard`, `RatgeberTOC`, `RatgeberProductCTA`, `RatgeberTeaser` sowie `article.css` (eigenes Prose-Styling, kein neues Tailwind-Plugin).
- Hauptnavigation entschlacken: „Ratgeber“ als Top-Link, „Services“/„Ablauf“/„Bewertungen“ in ein „Infos“-Dropdown, Desktop-Menü erst ab `lg`; die vier Vermietung-Einträge bleiben unverändert.
- Startseiten-Teaser zwischen `CityGrid` und FAQ, Footer-Gruppe „Ratgeber“ mit den drei neuesten Artikeln, Backlink von der Karaoke-Produktseite.
- SEO: `Article`-, `BreadcrumbList`- und `FAQPage`-JSON-LD, Sitemap-Priorität für `/ratgeber*`, Lastmod-Auflösung für die neue Collection, OG-JPEG und RSS über die bestehenden Build-Schritte.
- Doku (`docs/ratgeber.md`, `docs/seo.md`, `docs/DESIGN.md`) und Tests (Playwright + Vitest).

**Non-goals:** kein CMS, keine Kommentare, kein MDX oder neues Dependency, keine Kategoriefilter/Paginierung, keine Autorenprofile, kein Ersatz der bestehenden FAQ-Seite.

## Capabilities

### New Capabilities

- `ratgeber`: Ratgeber-Hub, Artikel-Collection, Artikel-Template, Inhaltsregeln, SEO/JSON-LD und die Einbindung in Navigation, Startseite und Footer.

### Modified Capabilities

Keine. `technical-landingpages` bleibt unverändert: Die vier Vermietung-Einträge und die aktive Markierung bleiben exakt erhalten.

## Impact

- **Neu:** `src/content/ratgeber/karaoke-party-planen.md`, `src/pages/ratgeber.astro`, `src/pages/ratgeber/[slug].astro`, `src/components/ratgeber/*`, `src/components/RatgeberTeaser.astro`, `src/styles/article.css`, `src/lib/readingTime.ts`, `docs/ratgeber.md`, `tests/ratgeber.spec.ts`.
- **Geändert:** `src/content.config.ts`, `src/components/Navbar.astro`, `src/components/Footer.astro`, `src/pages/index.astro`, `src/pages/vermietung/karaoke-paket.astro`, `src/data/jsonLd.ts`, `astro.config.mjs`, `scripts/lastmod.mjs`, `scripts/generate-rss.mjs` (optional), `docs/seo.md`, `docs/DESIGN.md`.
- **Unverändert:** Produktdaten, Preise, Vermietung-Dropdown, Marketplace-Feed, bestehende JSON-LD-Typen.
