# Design

## Context

Siehe `proposal.md` – Why. Bestehende Muster, an die der Ratgeber andockt:

- Content Collections mit `glob`/`file` Loadern in `src/content.config.ts` (products, faqs, cities).
- Dynamische Route mit `getStaticPaths` in `src/pages/[city].astro`; Produktseiten nutzen `ProductLayout`.
- SEO-Builder in `src/data/jsonLd.ts`, Build-Artefakte über `astro.config.mjs`, `scripts/lastmod.mjs`, `scripts/generate-rss.mjs`.
- Astro 7.4.13, `output: 'static'`, `trailingSlash: 'never'`, `build.format: 'file'`.
- Kein `@tailwindcss/typography`; Markdown-Body braucht eigenes Prose-CSS.
- Desktop-Navigation ist aktuell ab `md` (768 px) sichtbar und mit acht Punkten bereits grenzwertig breit.

## Goals / Non-Goals

**Goals:**

- Artikel als Markdown ohne Code-Änderung veröffentlichen (`src/content/ratgeber/*.md`).
- Ein Template, das für alle weiteren Artikel trägt (Hero, TOC, Prose, CTA, FAQ).
- Ratgeber sichtbar machen, ohne die Vermietung-Navigation zu verwässern.
- Vollständige SEO-/Build-Integration ohne neue Dependencies.

**Non-Goals:**

- Kein CMS, keine Vorschau-Pipeline, keine Kommentare, kein MDX.
- Keine Kategorienfilter, Suche oder Paginierung auf dem Hub (später ergänzbar).
- Keine Änderung an Produktdaten, Preisen oder Vermietung-Dropdown.
- Kein Ersatz der bestehenden FAQ-Seite.

## Decisions

### 1. Markdown-Collection statt Astro-Seite pro Artikel

`ratgeber`-Collection mit `glob({ pattern: '**/*.md', base: 'src/content/ratgeber' })`. Der Dateiname ist der Slug, `render(entry)` liefert `Content` und `headings` für das TOC.

*Alternativen:* Eine `.astro`-Datei pro Artikel (mehr Layout-Freiheit, aber Code-Duplikation und kein einheitliches Schema); MDX (bräuchte `@astrojs/mdx` als neue Dependency). Markdown + GFM deckt Task-Listen, Tabellen und Blockquotes ab; Sonderblöcke kommen aus Frontmatter-gesteuerten Komponenten.

### 2. Zwei Routen, keine Sammelroute für den Hub

`src/pages/ratgeber.astro` (Hub) und `src/pages/ratgeber/[slug].astro` (Artikel). Das entspricht dem bestehenden `vermietung.astro` + `vermietung/`-Muster und erzeugt mit `build.format: 'file'` saubere URLs ohne `.html`.

### 3. Eigenes Prose-Styling statt Typography-Plugin

Neue `src/styles/article.css`, importiert im Artikel-Template. Selektoren über `.article-prose` gekapselt, `scroll-margin-top` für H2/H3 wegen der fixen Navbar.

*Alternativen:* `@tailwindcss/typography` (neue Dependency, Theme-Anpassung nötig) oder Tailwind-Klassen pro Element (Markdown-Body nicht erreichbar).

### 4. Navigation entschlacken statt nur ergänzen

Top-Level: Home · Vermietung ▾ · Infos ▾ (Services, Ablauf, Bewertungen) · Ratgeber · Kontakt · Wishlist. „Pakete“ bleibt ausschließlich im Vermietung-Dropdown (`/vermietung/pakete`), um die Doppelung mit dem Startseiten-Anker zu vermeiden. Desktop-Menü ab `lg` (1024 px), darunter Mobile-Menü.

*Alternativen:* Ratgeber nur in Footer/Startseite (weniger sichtbar); neunter Top-Link ohne Umbau (überläuft bei 768–1024 px); „Pakete“ zusätzlich im Infos-Dropdown (doppelte Zielseite).

Bestehende Selektoren `[data-vermietung-dropdown]` und `#mobile-vermietung-sub` bleiben erhalten, damit `tests/navigation.spec.ts` weiterhin die vier Vermietung-Einträge prüfen kann. Neue Gruppe bekommt `[data-infos-dropdown]`/`#mobile-infos-sub`; beide Mobile-Gruppen teilen sich ein Collapsible-Script.

### 5. JSON-LD über Builder in `src/data/jsonLd.ts`

`articleJsonLd()` liefert `Article` mit `author`/`publisher` als `@id`-Referenzen auf die bestehenden Person-/Organization-Knoten. Dazu `breadcrumbJsonLd()` (vorhanden) und `faqPageJsonLd()` aus den Frontmatter-FAQs. Bewusst kein `Product`, konsistent zu Produkt- und Landingpages.

### 6. Lesezeit aus `entry.body`

Kleine Helper-Funktion `readingTime(body)` (Wörter / 200, Minimum 1 Minute) in `src/lib/readingTime.ts`, unit-testbar. Kein Remark-Plugin nötig.

### 7. Build-Integration

- Sitemap: `/ratgeber` 0.7/weekly, `/ratgeber/*` 0.7/monthly.
- `lastmod.mjs`: `src/content/ratgeber` in `collectSourceFiles()`; `resolveSourceFiles('ratgeber/<slug>')` → Markdown-Datei + Artikel-Template.
- RSS: bestehender Generator liest `dist/`; optional Kategorie-Präfix `[Ratgeber]`.
- OG: Hero-WebP wiederverwenden; `generate-og-images.mjs` erzeugt das JPEG automatisch.
- Pagefind: automatisch, keine Metadaten nötig (Nicht-Produkte werden als Seite mit Excerpt gerendert).

### 8. Erster Artikel

`karaoke-party-planen.md` mit H1 aus `headline`, Lead, „Das Wichtigste in Kürze“, Miet-/Selbst-mitbringen-Abschnitt, sechs Problem-/Lösungs-Blöcken, GFM-Checkliste, CTA. Redaktionell: Ich-Perspektive, keine festen Preise, Nierencharakteristik nur bei den Wireless Mics, GEMA-Hinweis für öffentliche Feiern.

## Risks / Trade-offs

- **Anker brechen bei H2-Textänderungen** → TOC wird zur Build-Zeit aus denselben `headings` generiert; externe Deeplinks auf Artikel-Anker zunächst vermeiden.
- **Markdown ohne Typography-Plugin wirkt ungestylt** → eigenes `article.css` plus manueller Check bei 375/768/1280 px.
- **Navigation wird bei 1024 px knapp** → Breakpoint auf `lg`, `space-x-4`, Playwright-Overflow-Test bei 1024/1280/1440 px.
- **Footer-Query auf jeder Seite** → build-time `getCollection`, vernachlässigbar; `data-pagefind-ignore` bleibt.
- **Collection-Schema blockiert Build bei fehlenden Feldern** → gewünscht; Content-Guard-Test prüft zusätzlich Ich-Perspektive und eindeutige Titel.
- **RSS listet Artikel als „[Seite]“** → optionaler Kategorie-Prefix; kein Blocker.

## Migration Plan

1. Feature-Branch `feat/ratgeber-section` von aktuellem `main` (Karaoke-Änderungen sind committet).
2. Collection + erster Artikel + Routen + Komponenten.
3. Navigation/Startseite/Footer umstellen, Tests anpassen.
4. `pnpm run lint:agent && pnpm run check && pnpm test && pnpm run build`.
5. Deploy erst mit `pnpm run build:full` + `pnpm run indexnow-submit`.

Rollback: Branch nicht mergen; keine Datenbank-/Migrationsschritte. Einzelne Artikel lassen sich über `draft: true` deaktivieren.
