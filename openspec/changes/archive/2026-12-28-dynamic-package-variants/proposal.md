# Proposal

## Why

Die Paketvarianten aktualisieren aktuell nur Preis und eine kurze Auswahlzeile. Dadurch können Highlights und Paketinhalt weiter die alte Default-Konfiguration zeigen.

## What Changes

- Fügt wiederverwendbare dynamische Varianteninhalte für Highlights und Paketbestandteile hinzu.
- Synchronisiert Hero, Highlights und Paketinhalt mit der gewählten Variante.
- Nutzt dieselbe zentrale Variantenlogik für DJ-, Karaoke- und Veranstaltungspaket.

## Capabilities

### New Capabilities
- `dynamic-package-variants`: Variantenabhängige Paketdarstellung über gemeinsame Komponenten.

### Modified Capabilities
- `dj-package-sound-upgrades`: Paketinhalt und Highlights folgen der gewählten DJ-Soundvariante.

## Impact

- Neue gemeinsame Komponenten für Paket-Highlights und Paketinhalt
- DJ-, Karaoke- und Veranstaltungspaket-Seiten
- Upgrade-Komponenten
- Unit- und Playwright-Tests
