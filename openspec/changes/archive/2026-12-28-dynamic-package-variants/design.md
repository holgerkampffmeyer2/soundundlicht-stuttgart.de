# Design

## Decisions

- Jede Variantenkomponente emittiert ein gemeinsames Browser-Event `package-variant-changed` mit Slug, Titel, Preis und dynamischem Inhalt.
- Wiederverwendbare `PackageHighlights`- und `PackageContents`-Komponenten lesen dieses Event und aktualisieren nur Markierungen mit `data-package-variant-content`.
- Die zentrale Varianten-Map bleibt die einzige Quelle für Titel, Preis und Inhalt.
- Statische gemeinsame Bestandteile bleiben unverändert.

## Components

- `PackageHighlights.astro`
- Erweiterung `PackageContents.astro`
- Gemeinsame Event-Payload-Typen in `packageUpgradeData.ts`

## Testing

- Unit-Test für Variantenauflösung und Datenfelder
- Playwright-Test für wechselnde Highlight- und Inhaltszeilen auf allen drei Paketseiten
