# Proposal

## Why

Das DJ-Paket soll Kunden unterschiedliche Beschallungsstufen transparent anbieten, ohne dafür mehrere dünne Detailseiten anzulegen. Die Auswahl gehört auf die bestehende DJ-Paket-Seite und muss in Merkliste, Preis und Paketinhalt konsistent bleiben.

## What Changes

- Fügt auf `/vermietung/djpaket-fildern` vier Soundvarianten hinzu: 2× ICOA, 2× LD Maui, 2.1 ICOA und 2.2 ICOA.
- Definiert Paketpreise von 180€, 200€, 220€ und 240€ pro Tag.
- Synchronisiert Merkliste, sichtbaren Mietpreis und Paketinhalt mit der gewählten Variante.
- Behandelt die vier Varianten als exklusiv austauschbare Merkliste-Gruppe.
- Fügt keine eigenen Detailseiten für die Varianten hinzu.

## Capabilities

### New Capabilities
- `dj-package-sound-upgrades`: Variantenwahl und exklusive Merkliste für das DJ-Paket.

### Modified Capabilities
- `feature-inventory`: Die Merkliste verwaltet zusätzlich eine exklusive Varianten-Gruppe für das DJ-Paket.
- `product-detail-pages`: Das bestehende DJ-Paket unterstützt Varianten auf einer Seite statt eigener Seiten.

## Impact

- `src/pages/vermietung/djpaket-fildern.astro`
- Neue zentrale DJ-Upgrade-Daten- und Hilfslogik
- `src/lib/merklisteStore.ts`
- Unit- und Playwright-Tests
- Produkttexte, FAQ und JSON-LD der bestehenden DJ-Paket-Seite
