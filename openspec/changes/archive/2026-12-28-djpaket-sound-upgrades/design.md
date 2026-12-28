# Design

## Context

Das bestehende ICOA-Upgrade verwendet eine zentrale Slug-Gruppe und exklusive Merklisteinträge. Das DJ-Paket soll dieselbe Konsistenz besitzen, aber mit vier Varianten auf einer Seite und ohne neue Routen.

## Decisions

- Die bestehenden internen Varianten-Slugs werden als virtuelle Produkt-Slugs geführt:
  - `djpaket-icoa-tops`
  - `djpaket-fildern` für 2× LD Maui
  - `djpaket-icoa-21`
  - `djpaket-icoa-22`
- Licht, Nebel, Mikrofon und Kabel bleiben bei allen Varianten gemeinsam.
- Die Merkliste speichert genau einen virtuellen Variante-Slug.
- Beim Wechsel werden alle vier Varianten aus der Merkliste entfernt und die gewählte Variante hinzugefügt.
- Der sichtbare Mietpreis wird clientseitig auf den gewählten Variantenpreis umgeschaltet.
- Die Ladeauswahl ist die Maui-Stufe, weil sie die bisherige Seite darstellt.

## Prices

- 2× ICOA 12 A: ab 180€/Tag
- 2× LD Maui 28 G3: ab 200€/Tag
- 2× ICOA 12 A + 1× ICOA SUB 15 A: ab 220€/Tag
- 2× ICOA 12 A + 2× ICOA SUB 15 A: ab 240€/Tag

## Testing

- Vitest prüft Reihenfolge, Erkennung, Auswahl aus der Merkliste und Ersatzverhalten.
- Playwright prüft sichtbare Auswahl, Preiswechsel und Merkliste nach Seitenwechsel.
- Bestehende Build-, Lint- und Astro-Checks bleiben Pflicht.
