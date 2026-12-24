# Agent Instructions – Sound & Licht Stuttgart

## Projektübersicht
Astro 7.x SSG-Website für Veranstaltungstechnik-Verleih (PA-Anlagen, Partyboxen, Lichttechnik) im Großraum Stuttgart. Dark Theme, statischer Deploy auf GitHub Pages. Inhalte über Content Collections (products YAML, faqs JSON, cities JSON).

## Tech-Stack
- **Framework:** Astro 7.x (SSG, `output: 'static'`, `trailingSlash: 'never'`)
- **Styling:** Tailwind CSS 4.x, Dark Theme, CSS Custom Properties
- **Content:** Content Collections (products YAML, faqs JSON, cities JSON) mit Zod-Validierung
- **Search:** Pagefind (via `astro-pagefind`) — clientseitige Volltextsuche
- **Package-Manager:** pnpm
- **Tests:** Vitest (Unit) + Playwright (E2E)
- **Deploy:** GitHub Pages (static)
- **TypeScript:** 5.9.x (stable)

## Schnellstart / Docs
- [docs/DESIGN.md](docs/DESIGN.md) — Projektstruktur, Farbsystem, Komponenten, Animationen
- [docs/theme-system.md](docs/theme-system.md) — vollständige Token-Tabellen aller Themes
- [docs/citypage.md](docs/citypage.md) — Anleitung für neue City-Seiten
- [docs/search.md](docs/search.md) — Suche (Pagefind) im Detail
- [docs/seo.md](docs/seo.md) — SEO-Richtlinien & JSON-LD je Seitentyp
- [docs/wishlist.md](docs/wishlist.md) — Merkliste (Wunschliste) im Detail
- [docs/ratgeber.md](docs/ratgeber.md) — Ratgeber-Sektion: neue Artikel anlegen, Regeln, SEO

## Build- & Test-Kommandos
- `pnpm run dev` — Dev server
- `pnpm run build` — Production build → dist/ inkl. JPEG-OG-Bildern (für tägliche Entwicklung)
- `pnpm run build:full` — Build inkl. OG-JPEGs + RSS + urllist (für Deploy)
  - **Timeout:** Build braucht ~17–22s → Agent muss min. 60s Timeout setzen
- `pnpm run build:images` — WebP-Optimierung via Sharp (JPG/PNG in `public/img/`)
- `pnpm run og:images` — 1200×630-JPEG-OG-Bilder erzeugen und `og:image`/`twitter:image` in `dist/` auf JPEG umschreiben
- `pnpm run build:full-with-images` — Images + Build inkl. OG-JPEGs + RSS + urllist
- `pnpm run preview` — Preview build
- `pnpm run lint` — ESLint code linting (mit Cache, `.eslintcache`)
- `pnpm run lint:agent` — ESLint kompakt (`--format unix --quiet --cache`), token-optimiert für LLM/Agent-Checks (bevorzugt)
- `pnpm test` — Unit-Tests (Vitest, `--pool=forks`)
- `pnpm run validate:html` — HTML-Validierung via validatehtml.com (manuell: erste 5 URLs aus `public/urllist.txt`; mit Pfaden wie `dist/index.html` auch lokal vor dem Push, `--all` / `--limit N` / `--fail-on-warning` möglich)
- `npx playwright test` — E2E-Tests (Playwright)
- `pnpm run update-reviews` — Google-Rezensionen via Playwright-Scraper (angemeldete Session, Profil unter `~/.cache/sls-gmaps-profile`) in `src/data/google-reviews.json` aktualisieren (einmalig `pnpm run gmaps:login` ausführen; `--dry-run` zeigt nur den geplanten Ablauf)

Build output: `dist/` (static HTML + sitemap), `dist/marketplace.json` (JSON-Produktfeed für externe Marketplace-Integrationen, aus Content Collections, nicht in der Sitemap), `public/rss.xml`, `public/urllist.txt`.

## Git-Workflow
- Conventional Commits: `feat:`, `fix:`, `chore:`, `docs:`, `refactor:`, `ci:`
- Features auf eigenen Branches entwickeln
- Vor Commit: Build und Lint testen (`pnpm run build && pnpm run lint`)
- Keine Secrets (API-Keys, Passwörter) committen

## Definition of Done
- Nach Quellcode-Änderungen: `pnpm run lint:agent && pnpm run check && pnpm run build` (Tests falls betroffen)
- Vor Push (manuell bei Bedarf, für geänderte Seiten): `pnpm run validate:html dist/<geänderte-seite>.html` (HTML-Check der gebauten Datei über validatehtml.com; Exit-Code 1 bei Spec-Errors, mit `--fail-on-warning` auch bei Warnungen; ohne Argumente werden die ersten 5 Live-URLs aus `public/urllist.txt` geprüft)
- Nach reinen .md-Änderungen: direkt push (kein lint/build)
- Keine offenen TODOs im finalen Code hinterlassen

## Arbeitsweise
- Kleine, nachvollziehbare Änderungen bevorzugen
- Bestehende Patterns zuerst wiederverwenden, dann abstrahieren
- Bei unklaren Anforderungen lieber vorhandene Komponenten erweitern statt neue Systeme einführen
- **Serena als Hauptwerkzeug** für Suche & Code-Anpassungen nutzen (statt grep/sed/perl): `search_for_pattern`/`find_symbol` zum Auffinden, `replace_in_files` für Massen-Edits, `edit`/`replace_content` für Einzel-Edits. Bei `replace_in_files` den Repl ohne `\n` formulieren (das Tool fügt `\n` als Literal ein) — stattdessen den Needle bis in den Folgekontext ziehen.
- **Spec-Traceability:** Anforderungen in `openspec/specs/**/spec.md` tragen stabile IDs (`### Requirement: [REQ-…]`); Tests referenzieren sie als Präfix im Testnamen. OpenSpec plant Changes, die Tests sind die ausführbare Wahrheit.

## Wichtige Regeln & Grenzen

### Immer
- Domain: `soundundlicht-stuttgart.de`
- Preise als `"ab XX€"`-Text, nie fester Betrag
- Jede `<section>` braucht eine `h1`–`h6`-Überschrift; ohne Überschrift `<div>` verwenden (abgesichert durch `src/lib/sectionHeadings.test.ts`)
- Nach `build:full` für Deploy `indexnow-submit` ausführen
- **Ich-Perspektive** im gesamten User-Facing-Text (Einzelunternehmer, persönlich). Nur `impressum.astro` bleibt "Wir" (juristischer Text)

### Vorher fragen
- Dependencies hinzufügen
- Analytics-, Consent- oder Payment-Integrationen ändern

### Nie
- **Keine Emojis** in Content, UI oder Code (auch keine dekorativen Pfeil-/Warn-Emojis wie `👉`/`⚠️`); stattdessen Text, Listen oder SVG-Icons verwenden
- Secrets (API-Keys, Passwörter) committen
- Produktive URLs hart codieren (Domain ist `soundundlicht-stuttgart.de`)

## Wissen & Referenzen
- `docs/` — detaillierte Projekt-Doku (Suche, SEO, Merkliste, Design)
- `openspec/` — Feature-Specs (OpenSpec)
- `.serena/memories/` — persistentes Projektwissen (Tech-Stack, Konventionen); vor größeren Änderungen relevante Memories lesen

## OpenSpec Feature Development

This project uses OpenSpec for spec-driven development. To define and implement future features:

1. **Create a new change**:
   ```bash
   openspec new change "<feature-name>"
   ```
2. **Define artifacts**: Fill in `proposal.md`, `design.md`, `tasks.md`, and delta specs under `openspec/changes/<feature-name>/specs/`.
3. **Apply & Implement**: Implement the feature according to the specs and tasks.
4. **Archive & Sync**:
   ```bash
   openspec archive <feature-name> -y
   ```

## IndexNow (URL-Submission)

- `pnpm run indexnow-submit` — sendet alle URLs aus `public/urllist.txt` an `api.indexnow.org`
- Vorher immer `pnpm run build:full` ausführen (aktualisiert `urllist.txt`)
- Google wird nicht unterstützt — dafür Google Search Console nutzen

## Suche (Pagefind)

Kurzübersicht: clientseitige Volltextsuche über `astro-pagefind`, Katalog-Matching für `/vermietung/`, `data-pagefind-ignore` auf Navbar/Footer. Details & Tests: [docs/search.md](docs/search.md).

## SEO-Richtlinien

Kurzübersicht: JSON-LD je Seitentyp (Service, OfferCatalog, FAQPage, Product), Preise immer `"ab XX€"`, Titel-Pattern `"<Keyword> mieten in <Stadt> | Sound & Licht Stuttgart"`. Details: [docs/seo.md](docs/seo.md).

## Merkliste (Wunschliste für Anfragen)

Kurzübersicht: clientseitige Merkliste via `localStorage` (`sls_merkliste`), Komponenten `WishlistIcon`/`WishlistDrawer`/`WishlistButton`/`StickyMerkliste`, Events `toggle-merkliste`/`merkliste-prefill`. Buttons zeigen "Gemerkt" (btn-secondary) wenn Produkt schon in der Merkliste ist. WishlistDrawer "Jetzt anfragen" navigiert zu `/vermietung#kontakt`. Merkliste-Items werden in der Textarea "Weitere Informationen" des Kontaktformulars vorausgefüllt (`src/lib/cartData.ts`). Details & Tests: [docs/wishlist.md](docs/wishlist.md).
