# ratgeber Specification

## Purpose

Der Ratgeber liefert redaktionelle Anleitungen rund um Party- und Veranstaltungstechnik, verlinkt sie kontextuell zur passenden Miettechnik und macht neue Artikel ohne Code-Änderung veröffentlichbar.

## ADDED Requirements

### Requirement: [REQ-RAT-01] Ratgeber-Hub und Artikel-Routen

Das System SHALL eine Hub-Seite unter `/ratgeber` und je veröffentlichtem Collection-Eintrag eine Artikelseite unter `/ratgeber/<slug>` bereitstellen. Der Slug SHALL dem Dateinamen ohne `.md` entsprechen. Einträge mit `draft: true` SHALL weder geroutet noch gelistet werden.

#### Scenario: Hub listet veröffentlichte Artikel

- **WHEN** `/ratgeber` gebaut wird
- **THEN** enthält die Seite alle nicht als Entwurf markierten Artikel, sortiert nach `pubDate` absteigend
- **THEN** verlinkt jede Karte auf `/ratgeber/<slug>`

#### Scenario: Artikelseite wird erzeugt

- **WHEN** die Datei `src/content/ratgeber/karaoke-party-planen.md` ohne `draft` existiert
- **THEN** existiert nach dem Build `dist/ratgeber/karaoke-party-planen.html`
- **THEN** liefert die URL `/ratgeber/karaoke-party-planen` die Seite mit Status 200 aus

#### Scenario: Entwurf bleibt unsichtbar

- **WHEN** ein Eintrag `draft: true` trägt
- **THEN** erscheint er nicht auf dem Hub und es wird keine Route für ihn erzeugt

### Requirement: [REQ-RAT-02] Artikel-Darstellung und Inhaltsstruktur

Jede Artikelseite SHALL genau eine H1 aus dem Feld `headline` rendern, den Lead, Autor, Publikationsdatum und Lesezeit anzeigen sowie den Markdown-Body als Fließtext mit funktionierendem Inhaltsverzeichnis ausgeben. Die Inhaltsstruktur des ersten Artikels SHALL die Abschnitte „Das Wichtigste in Kürze“, „Was du mietest – und was du selbst mitbringst“, „Die 6 häufigsten Karaoke-Probleme“, „Checkliste: 15 Minuten vor dem Start“ und den Miet-CTA enthalten.

#### Scenario: Genau eine H1 und vollständige Metazeile

- **WHEN** ein Artikel gerendert wird
- **THEN** enthält die Seite genau ein `<h1>` mit dem Text aus `headline`
- **THEN** sind Autor, formatiertes Datum und Lesezeit sichtbar

#### Scenario: Inhaltsverzeichnis verlinkt Abschnitte

- **WHEN** der Artikel gerendert wird
- **THEN** listet das Inhaltsverzeichnis die H2-Überschriften des Markdown-Bodys
- **THEN** führt jeder Eintrag zu einem vorhandenen Anker im Artikel

#### Scenario: Checkliste ist als Task-List ausgezeichnet

- **WHEN** der Checklisten-Abschnitt gerendert wird
- **THEN** enthält er abhakbare Task-List-Einträge (GFM) mit sichtbaren Checkboxen

### Requirement: [REQ-RAT-03] SEO-Metadaten und strukturierte Daten

Jede Artikelseite SHALL `title`, `description` und Canonical aus dem Frontmatter bzw. der URL setzen sowie `Article`, `BreadcrumbList` und `FAQPage` JSON-LD mit absoluten URLs ausgeben. Das `Article`-Schema SHALL Autor, Publisher, `datePublished`, `dateModified`, `headline` und `mainEntityOfPage` enthalten. Produkt-Schema SHALL nicht ausgegeben werden.

#### Scenario: Meta-Tags und Canonical

- **WHEN** `/ratgeber/karaoke-party-planen` gebaut wird
- **THEN** entspricht `<title>` dem Frontmatter-`title`
- **THEN** entspricht die Meta-Description dem Frontmatter-`description`
- **THEN** zeigt das Canonical auf `https://soundundlicht-stuttgart.de/ratgeber/karaoke-party-planen`

#### Scenario: Article-JSON-LD ist vollständig

- **WHEN** die JSON-LD-Knoten der Artikelseite geprüft werden
- **THEN** existiert ein `Article` mit absoluter `image`-URL, `author` mit `@id` der Person und `publisher` mit `@id` der Organization
- **THEN** sind `datePublished` und `dateModified` gesetzt
- **THEN** existieren `BreadcrumbList` und `FAQPage`
- **THEN** existiert kein `Product`

### Requirement: [REQ-RAT-04] Interne Verlinkung und Produkt-CTA

Der Artikel SHALL die im Frontmatter gelisteten Produkte als CTA-Karten mit Preis und Link zur Produktdetailseite rendern. Der erste Artikel SHALL auf `/vermietung/karaoke-paket`, `/vermietung/jbl-partybox-wireless-mic`, `/vermietung/mini-party-beamer` und `/vermietung/pakete` verlinken. Die Karaoke-Produktseite SHALL einen Rücklink auf den Artikel enthalten.

#### Scenario: Produktkarten aus Frontmatter

- **WHEN** der Artikel `relatedProducts` enthält
- **THEN** zeigt der CTA-Bereich je Produkt Titel, Preis im Format `ab XX€` und einen Link auf `detailPage`

#### Scenario: Rücklink von der Produktseite

- **WHEN** `/vermietung/karaoke-paket` gerendert wird
- **THEN** enthält die Seite einen Link auf `/ratgeber/karaoke-party-planen`

### Requirement: [REQ-RAT-05] Einbindung in Navigation, Startseite und Footer

Die Hauptnavigation SHALL „Ratgeber“ als Top-Link auf `/ratgeber` führen und auf `/ratgeber*` als aktiv markieren. „Services“, „Ablauf“ und „Bewertungen“ SHALL in einem „Infos“-Dropdown gebündelt werden; die vier Vermietung-Einträge SHALL unverändert bleiben. Die Startseite SHALL einen kompakten Ratgeber-Abschnitt mit den neuesten Artikeln zeigen, der Footer SHALL die drei neuesten Artikel plus „Alle Ratgeber“ verlinken. Das Desktop-Menü SHALL erst ab 1024 px sichtbar sein.

#### Scenario: Top-Link und aktive Markierung

- **WHEN** `/ratgeber/karaoke-party-planen` geöffnet wird
- **THEN** enthält das Desktop-Menü einen Link „Ratgeber“ auf `/ratgeber` mit aktiver Klasse

#### Scenario: Infos-Dropdown ersetzt Einzelanker

- **WHEN** die Startseite auf einem Desktop-Viewport ab 1024 px geöffnet wird
- **THEN** sind `/#services`, `/#ablauf` und `/#bewertungen` innerhalb des Infos-Dropdowns erreichbar
- **THEN** sind sie nicht mehr als eigenständige Top-Level-Links gerendert
- **THEN** bleiben die vier Vermietung-Einträge unverändert

#### Scenario: Startseiten-Teaser und Footer

- **WHEN** die Startseite gerendert wird
- **THEN** enthält der Abschnitt `#ratgeber` mindestens eine Artikelkarte und einen Link auf `/ratgeber`
- **THEN** enthält der Footer einen Link auf `/ratgeber` und auf den Artikel

#### Scenario: Kein Überlauf im Desktop-Menü

- **WHEN** `/` bei 1024, 1280 und 1440 px Breite geöffnet wird
- **THEN** ist `document.documentElement.scrollWidth` nicht größer als die Viewport-Breite

### Requirement: [REQ-RAT-06] Build-Artefakte und Lastmod

Sitemap, `urllist.txt` und RSS SHALL `/ratgeber` und alle veröffentlichten Artikel enthalten. Das Lastmod eines Artikels SHALL aus dem Git-Datum der zugehörigen Markdown-Datei stammen.

#### Scenario: Sitemap und urllist enthalten die neuen URLs

- **WHEN** `pnpm run build:full` abgeschlossen ist
- **THEN** enthalten `sitemap-0.xml` und `urllist.txt` die URLs `/ratgeber` und `/ratgeber/karaoke-party-planen`

#### Scenario: RSS enthält den Artikel

- **WHEN** `dist/rss.xml` geprüft wird
- **THEN** enthält der Feed einen Eintrag mit dem Artikel-Link

#### Scenario: Lastmod kommt aus dem Artikel

- **WHEN** die Sitemap für `/ratgeber/karaoke-party-planen` aufgelöst wird
- **THEN** entspricht `lastmod` dem letzten Git-Commit-Datum von `src/content/ratgeber/karaoke-party-planen.md`

### Requirement: [REQ-RAT-07] Redaktionelle Regeln für Ratgeber-Inhalte

Ratgeber-Inhalte SHALL in der Ich-Perspektive formuliert sein. User-Facing-Preise SHALL ausschließlich als `ab XX€` erscheinen. Jeder Artikel SHALL `title`, `headline`, `description`, `pubDate`, `category`, `image`, `imageAlt` und `lead` besitzen.

#### Scenario: Keine Wir-Form im Ratgeber

- **WHEN** alle Dateien unter `src/content/ratgeber/` geprüft werden
- **THEN** enthält der Fließtext keine Formen von „wir“, „uns“ oder „unser“ (Ausnahme: Zitate)

#### Scenario: Pflichtfelder sind gesetzt

- **WHEN** die Collection validiert wird
- **THEN** schlägt der Build bei fehlendem Pflichtfeld fehl
- **THEN** zeigt der Artikel keinen festen Preis, sondern nur `ab XX€`-Texte
