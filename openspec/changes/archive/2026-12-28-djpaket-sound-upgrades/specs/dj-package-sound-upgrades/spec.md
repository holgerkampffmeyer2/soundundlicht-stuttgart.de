# dj-package-sound-upgrades Specification

## Purpose

Ergänzt das bestehende DJ-Paket um vier gegenseitig ausschließende Soundvarianten auf derselben Detailseite.

## ADDED Requirements

### Requirement: [REQ-DJ-UPGRADE-01] Vier Soundvarianten auf der DJ-Paket-Seite

Die DJ-Paket-Seite SHALL genau vier Varianten in dieser Reihenfolge anbieten: 2× ICOA, 2× LD Maui, 2.1 ICOA und 2.2 ICOA. Jede Variante SHALL einen Mietpreis anzeigen.

#### Scenario: Reihenfolge und Preise

- **WHEN** die Variante auf der DJ-Paket-Seite angezeigt wird
- **THEN** stehen die Preise in dieser Reihenfolge: 180€, 200€, 220€ und 240€ pro Tag

#### Scenario: Keine zusätzlichen Detailseiten

- **WHEN** die Varianten angezeigt werden
- **THEN** führen sie nicht auf separate Produktdetailseiten

### Requirement: [REQ-DJ-UPGRADE-02] Exklusive Merkliste

Beim Wechsel SHALL die Merkliste genau eine DJ-Soundvariante enthalten. Das gemeinsame DJ-Paket Licht-/Nebel-/Mikrofonangebot SHALL nicht als zweite Paketwahl erscheinen.

#### Scenario: Wechsel zwischen Varianten

- **WHEN** eine andere Soundvariante gewählt wird
- **THEN** wird die zuvor gewählte Variante ersetzt

### Requirement: [REQ-DJ-UPGRADE-03] Konsistenter Paketinhalt

Die gewählte Variante SHALL den sichtbaren Soundbestandteil aktualisieren, während Lichttechnik, Nebelmaschine, Mikrofon und Kabel in allen Varianten enthalten bleiben.

#### Scenario: Wechsel der PA-Anlage

- **WHEN** eine andere Soundvariante gewählt wird
- **THEN** aktualisieren sich Bezeichnung und Preis der PA-Anlage
- **AND THEN** bleiben Lichttechnik, Nebelmaschine, Mikrofon und Kabel unverändert enthalten
