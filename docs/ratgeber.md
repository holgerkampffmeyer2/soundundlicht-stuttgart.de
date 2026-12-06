# Ratgeber

Der Ratgeber ist eine Markdown-Content-Collection für redaktionelle Artikel rund um Party- und Veranstaltungstechnik. Jeder Artikel wird statisch als `/ratgeber/<slug>` gebaut, der Hub liegt unter `/ratgeber`.

## Aufbau

```
src/content/ratgeber/<slug>.md        # Artikel (Dateiname = URL-Slug)
src/pages/ratgeber.astro              # Hub
src/pages/ratgeber/[slug].astro       # dynamisches Template
src/components/ratgeber/              # RatgeberArticle, RatgeberCard, RatgeberTOC, RatgeberProductCTA
src/components/RatgeberTeaser.astro   # Abschnitt auf der Startseite
src/styles/article.css                # Prose-Styling (kein Typography-Plugin)
```

## Neuen Artikel anlegen

1. Datei `src/content/ratgeber/<slug>.md` anlegen. Der Dateiname ohne `.md` ist der Slug, z. B. `karaoke-party-planen.md` → `/ratgeber/karaoke-party-planen`.
2. Frontmatter ausfüllen (Schema in `src/content.config.ts`):

```yaml
---
title: "Kurzer SEO-Title ohne Brand (max. ~60 Zeichen)"
headline: "Ausführliche H1 – darf länger und konkreter sein"
description: "Meta-Description, ~150–160 Zeichen, mit Ortsbezug"
pubDate: 2026-12-06
updatedDate: 2026-12-10        # optional
category: Karaoke              # Karaoke | Ton & Aufbau | Licht | Planung
image: /img/vermietung/karaoke-paket-hero.webp
imageAlt: "Beschreibung des Motivs"
lead: "Einleitender Teaser unter der H1."
relatedProducts:
  - karaoke-paket
  - jbl-partybox-wireless-mic
faqs:
  - question: "Frage?"
    answer: "Antwort."
draft: false                   # true = nicht gebaut und nicht gelistet
---
```

3. Body als Markdown schreiben. **Keine H1 im Body** – die H1 kommt aus `headline`. Mit `##` beginnen, `###` für Unterabschnitte.

## Inhaltliche Regeln

- **Ich-Perspektive** («ich vermiete», «bei mir») – wie überall auf der Seite, nur `impressum.astro` bleibt «Wir».
- **Preise** ausschließlich als `ab XX€`-Text oder gar nicht; keine festen Beträge.
- **Produkte** im Body verlinken (`/vermietung/<slug>`), nicht als HTML einbetten. Die Produktkarten unter dem Artikel entstehen automatisch aus `relatedProducts`.
- **GEMA/Lizenzen** bei öffentlichen Feiern ehrlich erwähnen, ohne Rechtsberatung.
- **Markenaussagen** nur, wenn sie in den Produktdaten belegt sind (z. B. Nierencharakteristik nur bei den Wireless Mics).
- **Anker** entstehen aus den H2-Texten. Das Inhaltsverzeichnis wird zur Build-Zeit aus denselben Headings erzeugt – H2-Texte nach Veröffentlichung nicht mehr umbenennen, sonst brechen Deeplinks.
- **Kachel-Layout:** Jede H2-Sektion wird rein per CSS (`src/styles/article.css`) als Karte mit Akzentbalken gerendert. Autor:innen schreiben normales Markdown; für eine neue Kachel genügt eine weitere `##`-Überschrift.

Markdown unterstützt GFM: Task-Listen (`- [ ]`), Tabellen und Blockquotes. Die Checkliste im Karaoke-Artikel nutzt Task-Listen.

## Was automatisch passiert

- Hub, Sitemap (`/ratgeber` 0.7/weekly, Artikel 0.7/monthly) und `urllist.txt` nehmen den Artikel auf.
- RSS bekommt den Artikel mit Kategorie `[Ratgeber]`.
- OG-JPEG wird aus `image` erzeugt; das Bild sollte ein 16:9-Motiv sein.
- Lastmod kommt aus dem letzten Git-Commit der Markdown-Datei (`scripts/lastmod.mjs`).
- JSON-LD: `Article` + `BreadcrumbList` + `FAQPage` (aus den Frontmatter-FAQs), bewusst **kein** `Product`.
- Pagefind indexiert die Seite als Typ `ratgeber`.

## Einbindung

- **Startseite:** `RatgeberTeaser` zeigt die drei neuesten Artikel im Abschnitt `#ratgeber`.
- **Footer:** die drei neuesten Artikel plus „Alle Ratgeber“.
- **Navigation:** „Ratgeber“ ist Top-Link; auf `/ratgeber*` aktiv.
- **Produktseiten:** passende Artikel als RelatedLink verlinken (Beispiel Karaoke-Paket → Karaoke-Ratgeber).

## Prüfen

```bash
pnpm run lint:agent
pnpm run check
pnpm test                       # u. a. readingTime + Content-Guard (Ich-Perspektive, Produkt-Slugs)
pnpm run build
npx playwright test tests/ratgeber.spec.ts tests/navigation.spec.ts tests/seo-artifacts.spec.ts
```

Der Content-Guard `src/lib/ratgeberContent.test.ts` prüft Pflichtfelder, eindeutige Titel/Descriptions, fehlende Wir-Form und existierende Produkt-Slugs. Für Deploy danach `pnpm run build:full` und `pnpm run indexnow-submit`.
