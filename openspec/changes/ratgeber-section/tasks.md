# Tasks

## 1. Content Collection und Artikelinhalt

- [x] 1.1 `ratgeber`-Collection in `src/content.config.ts` ergänzen (glob-Loader, Schema mit `title`, `headline`, `description`, `pubDate`, `updatedDate?`, `category`, `image`, `imageAlt`, `lead`, `relatedProducts`, `faqs`, `draft`) und in `collections` exportieren. Verifikation: `pnpm run check` ohne Schemafehler.
- [x] 1.2 `src/lib/readingTime.ts` implementieren (Wörter/200, Minimum 1 Minute) und `src/lib/readingTime.test.ts` mit kurzem/langem Text, Markdown-Syntax und Mindestwert anlegen. Verifikation: `pnpm test -- readingTime` grün.
- [x] 1.3 `src/content/ratgeber/karaoke-party-planen.md` anlegen: Frontmatter (Title ohne Brand, H1 aus dem Vorschlag, Meta-Description, `pubDate: 2026-12-06`, Kategorie `Karaoke`, Hero-WebP, `relatedProducts`, drei FAQs) und Body mit „Das Wichtigste in Kürze“, Miet-/Selbst-mitbringen-Abschnitt, sechs Problem-/Lösungs-Blöcken, CTA-Text und GFM-Checkliste. Ich-Perspektive, keine festen Preise, GEMA-Hinweis. Verifikation: Datei enthält kein `\b(wir|uns|unser)\b` (außer Zitaten) und kein `# `.
- [x] 1.4 Content-Guard `src/lib/ratgeberContent.test.ts`: prüft Pflichtfelder, eindeutige Titel/Descriptions, keine Wir-Form und Existenz der referenzierten Produkt-Slugs. Verifikation: `pnpm test -- ratgeberContent` grün.

## 2. Artikel-Template und Komponenten

- [x] 2.1 `src/styles/article.css` mit Prose-Regeln für H2/H3, Absätze, Listen, Links, Blockquotes, Tabellen, Task-Listen und `scroll-margin-top` anlegen. Verifikation: im Artikel sichtbar gestylt, keine ungestylten Markdown-Elemente bei 375 und 1280 px.
- [x] 2.2 `src/components/ratgeber/RatgeberTOC.astro` aus `render(entry).headings` bauen: Desktop sticky, mobil `<details>`, `aria-label="Inhaltsverzeichnis"`. Verifikation: jeder TOC-Link trifft einen vorhandenen Anker.
- [x] 2.3 `src/components/ratgeber/RatgeberCard.astro` für Hub/Startseite (Kategorie, Titel, Description, Datum, Lesezeit, Link). Verifikation: Komponente rendert ohne Props-Fehler im Hub.
- [x] 2.4 `src/components/ratgeber/RatgeberProductCTA.astro`: löst `relatedProducts` gegen die products-Collection auf und rendert Titel, `ab XX€`-Preis und Detail-Link. Verifikation: drei Karten für den ersten Artikel, keine festen Preise.
- [x] 2.5 `articleJsonLd()` in `src/data/jsonLd.ts` ergänzen (`Article` mit absoluten URLs, `author`/`publisher` als `@id`, `datePublished`, `dateModified`, `mainEntityOfPage`, `inLanguage`). Verifikation: Unit-Test `src/data/jsonLd.test.ts` bzw. bestehender Test deckt die Pflichtfelder ab.
- [x] 2.6 `src/components/ratgeber/RatgeberArticle.astro` bauen: Layout, Navbar, Breadcrumb, Hero mit H1/Lead/Metazeile, TOC, `<Content />` in `.article-prose`, Autor-Kasten, RatgeberProductCTA, FAQSection, Footer. Verifikation: Komponente kompiliert und rendert genau eine H1.
- [x] 2.7 `src/pages/ratgeber/[slug].astro` mit `getStaticPaths` (draft-Filter), `render(entry)`, Breadcrumb-/Article-/FAQ-JSON-LD und `image`/`preloadImage`. Verifikation: `pnpm run build` erzeugt `dist/ratgeber/karaoke-party-planen.html`.
- [x] 2.8 `tests/ratgeber.spec.ts` für die Artikelseite anlegen: Status 200, genau eine H1, Meta-Description, Canonical, sichtbare Metazeile, TOC-Anker, Artikel-JSON-LD inkl. absoluter Bild-URL, kein `Product`, sichtbare Checkliste und Produktkarten. Verifikation: `npx playwright test tests/ratgeber.spec.ts` grün.

## 3. Ratgeber-Hub

- [x] 3.1 `src/pages/ratgeber.astro` bauen: Hero, Featured-Artikel, Karten-Grid, CTA zu `/vermietung`, Breadcrumb- und `CollectionPage`-JSON-LD. Verifikation: `pnpm run build` erzeugt `dist/ratgeber.html`.
- [x] 3.2 Hub-Tests in `tests/ratgeber.spec.ts` ergänzen: Status 200, H1, Link auf `/ratgeber/karaoke-party-planen`, Sortierung nach Datum. Verifikation: `npx playwright test tests/ratgeber.spec.ts` grün.

## 4. Hauptnavigation entschlacken

- [x] 4.1 `src/components/Navbar.astro` auf Gruppen umbauen: Desktop ab `lg`, Top-Level Home/Vermietung/Infos/Ratgeber/Kontakt/Wishlist, Infos-Dropdown mit Services/Ablauf/Bewertungen, Ratgeber aktiv bei `/ratgeber*`, `group-focus-within` für Tastaturbedienung. Bestehende Selektoren `[data-vermietung-dropdown]` und `#mobile-vermietung-sub` erhalten. Verifikation: `pnpm run check` und `pnpm run build` grün.
- [x] 4.2 Mobile-Menü: zweite Collapsible-Gruppe `#mobile-infos-sub` über ein gemeinsames `data-mobile-group-btn`-Script, Ratgeber als eigener Link. Verifikation: beide Gruppen öffnen/schließen und `aria-expanded` stimmt.
- [x] 4.3 Scroll-Spy so erweitern, dass der Infos-Trigger aktiv wird, wenn ein enthaltener Anker aktiv ist. Verifikation: auf `/#ablauf` ist der Infos-Trigger markiert.
- [x] 4.4 `siteNavigationJsonLd` in `src/data/jsonLd.ts` auf die neue Top-Level-Struktur aktualisieren. Verifikation: JSON-LD enthält Ratgeber und Kontakt.
- [x] 4.5 `tests/navigation.spec.ts` erweitern: Ratgeber-Top-Link und aktive Klasse, Services/Ablauf/Bewertungen nur im Infos-Dropdown, vier Vermietung-Einträge unverändert, Mobile-Menü unter 1024 px, kein horizontaler Overflow bei 1024/1280/1440 px. Verifikation: `npx playwright test tests/navigation.spec.ts` grün.

## 5. Startseite, Footer und Produkt-Rücklink

- [x] 5.1 `src/components/RatgeberTeaser.astro` anlegen und in `src/pages/index.astro` zwischen `CityGrid` und `FAQSection` einbauen (ID `ratgeber`, neueste Artikel, „Alle Ratgeber“). Verifikation: Startseite zeigt mindestens eine Artikelkarte.
- [x] 5.2 `src/components/Footer.astro` um die Gruppe „Ratgeber“ mit den drei neuesten Artikeln und „Alle Ratgeber →“ ergänzen. Verifikation: Footer auf `/` und auf einer Produktseite enthält den Artikel-Link.
- [x] 5.3 `src/pages/vermietung/karaoke-paket.astro` um einen RelatedLink auf `/ratgeber/karaoke-party-planen` ergänzen. Verifikation: Link ist auf der Produktseite sichtbar.
- [x] 5.4 Integrationstests in `tests/ratgeber.spec.ts` ergänzen: Teaser auf `/`, Footer-Link, Rücklink auf der Karaoke-Produktseite. Verifikation: `npx playwright test tests/ratgeber.spec.ts` grün.

## 6. SEO- und Build-Artefakte

- [x] 6.1 `astro.config.mjs`: Sitemap-Prioritäten für `/ratgeber` (0.7/weekly) und `/ratgeber/*` (0.7/monthly) ergänzen. Verifikation: `build:full` erzeugt die URLs mit den erwarteten Werten.
- [x] 6.2 `scripts/lastmod.mjs`: `src/content/ratgeber` in `collectSourceFiles()` aufnehmen und `resolveSourceFiles` für `ratgeber`/`ratgeber/<slug>` erweitern; `scripts/lastmod.test.mjs` ergänzen. Verifikation: `node --test scripts/lastmod.test.mjs` grün, Sitemap-Lastmod entspricht dem Git-Datum der Markdown-Datei.
- [x] 6.3 `scripts/generate-rss.mjs`: Ratgeber-URLs mit Kategorie `[Ratgeber]` ausgeben. Verifikation: `dist/rss.xml` enthält den Artikel mit korrektem Präfix.
- [x] 6.4 `tests/seo-artifacts.spec.ts` um `/ratgeber` und den Artikel in Sitemap, `urllist.txt` und RSS erweitern. Verifikation: `npx playwright test tests/seo-artifacts.spec.ts` grün.

## 7. Dokumentation

- [x] 7.1 `docs/ratgeber.md` anlegen: neuen Artikel veröffentlichen (Dateiname = Slug, Frontmatter-Felder, Bild, `relatedProducts`, FAQs, Ich-Perspektive, keine Festpreise, Interne Links, Tests). Verifikation: Anleitung deckt den ersten Artikel vollständig ab.
- [x] 7.2 `docs/seo.md` um Ratgeber-JSON-LD und Slug-Konvention ergänzen; `docs/DESIGN.md` um Routen/Komponenten/Collection erweitern; `AGENTS.md` um den Link auf `docs/ratgeber.md` ergänzen. Verifikation: Doku verweist auf existierende Pfade und Kommandos.

## 8. Integrations- und Qualitätsgate

- [x] 8.1 `pnpm run lint:agent && pnpm run check && pnpm test` ausführen und alle Fehler beheben. Verifikation: alle drei Kommandos exit 0.
- [x] 8.2 `pnpm run build` (60 s Timeout) ausführen. Verifikation: `dist/ratgeber.html` und `dist/ratgeber/karaoke-party-planen.html` existieren.
- [x] 8.3 `npx playwright test` vollständig ausführen. Verifikation: alle Specs grün, keine Regression in Navigation, JSON-LD oder SEO-Artefakten.
- [x] 8.4 Responsive-Gegenprobe bei 375/768/1024/1280 px auf `/`, `/ratgeber` und Artikelseite. Verifikation: kein horizontaler Overflow, TOC und Tabellen bleiben lesbar.
- [x] 8.5 `git diff --stat` und `git status` prüfen: nur beabsichtigte Dateien, keine Secrets, keine Änderungen an Produktpreisen. Verifikation: Diff entspricht dem Proposal-Impact.

## Workflow follow-up

- Change nach Review archivieren (`openspec archive ratgeber-section -y`).
- Deploy mit `pnpm run build:full` und anschließend `pnpm run indexnow-submit`.
