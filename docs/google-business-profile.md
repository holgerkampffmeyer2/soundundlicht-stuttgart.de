# Google Business Profile – Optimierungen

> Stand: 2026-11-26. Manuelle Offline-Maßnahmen, ergänzend zu `seo-offsite.md`.
> Alle kopierbaren Texte sind in Ich-Perspektive formuliert und enthalten keine
> wörtliche Wiederholung einer H1 aus der Website. Preise immer als Text
> `ab XX€ / Tag`, nie als festen Betrag in ein Preis-Feld schreiben.

---

## 1. Eckdaten / NAP

| Feld | Wert |
|---|---|
| Name | `Holger Kampffmeyer – DJ Dienstleistungen` (bestehender Eintrag; keine Keyword-Erweiterung) |
| Marke auf der Website | `Sound & Licht Stuttgart` |
| Adresse | Magellanstraße 4, 70771 Leinfelden-Echterdingen |
| Telefon | +49 171 1467491 |
| E-Mail | holger.kampffmeyer+dj@gmail.com |
| Website | `https://soundundlicht-stuttgart.de/vermietung?utm_source=google&utm_medium=organic&utm_campaign=gbp` |
| Anfrage-CTA | `https://soundundlicht-stuttgart.de/vermietung?utm_source=google&utm_medium=organic&utm_campaign=gbp#kontakt` |

**Regel:** Name, Adresse und Telefon exakt so in allen Verzeichnissen halten
(Google, Bing Places, Apple Maps, Gelbe Seiten, 11880, Facebook). Keine
Abkürzungen wie `LE` oder `Stgt.` im Eintrag.

---

## 2. Schritte im Google-Unternehmensprofil

### Schritt 1 – Eintrag absichern
- [ ] In Google Maps / Business Profile prüfen, ob der Eintrag bereits beansprucht ist.
- [ ] Verifizierung abschließen (Telefon, Postkarte oder Video – je nach Angebot im Konto).
- [ ] Zweit-E-Mail als Kontoinhaberin / -inhaber hinterlegen, damit der Zugang nicht verloren geht.

### Schritt 2 – Kategorien setzen
- [ ] **Primär:** `Veranstaltungstechnik-Verleih` (falls nicht vorhanden: nächstliegende Kategorie für Event-Technik/Verleih).
- [ ] **Sekundär:** `DJ-Service`, `Party-Service`, `Lautsprecherverleih`, `Lichtanlagenverleih`, `Veranstaltungsservice`.
- [ ] Nicht mehr Kategorien setzen, als tatsächlich angeboten werden.

### Schritt 3 – Kontakt & Website
- [ ] NAP exakt aus Abschnitt 1 übernehmen.
- [ ] Website-Link auf `/vermietung` setzen, nicht nur auf die Startseite.
- [ ] UTM-Parameter wie oben verwenden, damit GBP-Klicks in der Analyse sichtbar sind.
- [ ] Telefonnummer als Klick-Link aktivieren; E-Mail nur dort hinterlegen, wo Google sie zulässt.

### Schritt 4 – Öffnungszeiten & Abholung
- [ ] Keine festen Zeiten erfinden. Wenn Abholung nur nach Absprache möglich ist, das in Beschreibung, Services und Q&A klar sagen.
- [ ] Attribute prüfen: `Abholung vor Ort`, `Termin erforderlich`, `Lokal geführt`, `Frau/Ger führt den Betrieb` (falls zutreffend).

### Schritt 5 – Beschreibung, Services und Angebote
- [ ] Beschreibung aus Abschnitt 3 einfügen.
- [ ] Services aus Abschnitt 4 anlegen; Preise als Text `ab XX€ / Tag`.
- [ ] Angebote/Produkte mit echten Fotos aus `public/img/vermietung/` anlegen.
- [ ] Keine festen Beträge in Google-Preisfelder schreiben, wenn der Endpreis vom Paket abhängt.

### Schritt 6 – Fotos & Video
- [ ] Mindestens 12 echte Fotos hochladen, siehe Bildplan in Abschnitt 7.
- [ ] Titel der Fotos beschreibend, aber ohne Keyword-Stuffing (`PA-Setup ICOA`, `JBL Partybox 300`).
- [ ] Keine Stock-, KI- oder fremden Bilder ohne Freigabe verwenden.

### Schritt 7 – Q&A und Bewertungen
- [ ] Die sechs Fragen aus Abschnitt 5 selbst anlegen und beantworten.
- [ ] Nach jedem Verleih um eine Bewertung bitten (Google-Link oder QR-Code, kein incentives-versprochenes Geschenk).
- [ ] Neue Rezension innerhalb von 24–48 Stunden beantworten, Vorname einfügen.
- [ ] Danach `pnpm run update-reviews` ausführen; Website und JSON-LD ziehen automatisch mit.

### Schritt 8 – Posts & Rhythmus
- [ ] Wöchentlich einen Beitrag aus Abschnitt 6 posten.
- [ ] Monatlich Insights prüfen: Anrufe, Routenanfragen, Website-Klicks, Suchbegriffe.
- [ ] Monatlich NAP-Konsistenz und Kategorien gegen `seo-offsite.md` abgleichen.

---

## 3. Beschreibung (copy & paste)

**Feld:** „Beschreibung“ / „Über uns“ – maximal 750 Zeichen.

```text
Ich vermiete Veranstaltungstechnik für Feiern, Hochzeiten, Vereins- und Firmenfeiern in Stuttgart und Umgebung: PA-Anlagen, Partyboxen, Lichttechnik, Mikrofone, Nebelmaschinen und Komplettpakete. Du holst die Technik in Leinfelden-Echterdingen ab, siehst sie vorher und bekommst eine persönliche Einweisung. Kabel sind dabei, und ich zeige dir Aufbau und Bedienung. Preise je nach Gerät, zum Beispiel Mikrofon ab 10€ / Tag oder Partypaket ab 160€ / Tag. Auf Wunsch bin ich auch als DJ dabei. Ich melde mich auf Anfrage innerhalb von 12 Stunden. Abholung: Magellanstraße 4, 70771 Leinfelden-Echterdingen.
```

**Kurzform für „Was bietest du an?“ / Attribute:**

```text
PA, Partyboxen, Licht und Komplettpakete zum Abholen in Echterdingen – mit Einweisung.
```

**Nicht verwenden:**
- „Wir“ (außer im juristischen Impressum).
- „Wenn du eine PA Anlage mieten in Stuttgart willst, …“ – zu offensichtliche Keyword-Wiederholung.
- Feste Preise ohne `ab`, z. B. „160 €“.

---

## 4. Services (copy & paste)

Jede Leistung als eigener GBP-Service anlegen. Preis als Text in die Beschreibung,
nicht als festen Betrag in ein Preis-Feld.

### PA-Anlagen
```text
Sound für Geburtstage, Hochzeiten und Vereinsfeiern – von der kompakten Anlage bis zum System für rund 150 Gäste. Ich erkläre dir bei der Abholung Aufstellung, Presets und Kabelwege. Ab 100€ / Tag.
```

### Partyboxen & JBL
```text
JBL Partybox 300 und 320 mit Akku, Bluetooth und Lightshow für bis zu 80 Personen. Du kannst die Boxen vor der Miete ansehen und bekommst die Einweisung direkt dazu. Ab 80€ / Tag.
```

### Lichttechnik
```text
LED-PARs, Moving Heads, Laserbar und Nebel für die richtige Stimmung auf der Feier. Ich zeige dir die Grundsteuerung bei der Übergabe. Ab 15€ / Tag.
```

### Komplettpakete
```text
Partypaket, Akku-Party-Paket oder Club-Paket – Technik, Kabel und Zubehör aufeinander abgestimmt. Du sagst mir die Personenzahl, ich schlage ein passendes Set vor. Ab 130€ / Tag.
```

### DJ-Equipment
```text
Mischpult, Mikrofone und DJ-Setup für alle, die selbst auflegen wollen. Ich erkläre den Signalweg und das Zusammenpacken bei der Abholung. Ab 200€ / Tag.
```

### Mikrofon & Mischpult
```text
Für Ansagen, Karaoke oder kleine Räume: Mikrofone und einfache Mischpulte, die sofort funktionieren. Alles mit Kabeln und kurzer Einweisung. Ab 10€ / Tag.
```

### Nebelmaschinen
```text
Nebel für Lichteffekte und besondere Momente auf der Feier. Ich erkläre dir Bedienung, Röhrung und sichere Anwendung bei der Übergabe. Ab 20€ / Tag.
```

### DJ-Service
```text
Wenn du nicht nur Technik, sondern auch Musik und ein bisschen Moderation brauchst, bin ich selbst als DJ dabei. Ich stimme mich vorher mit dir ab und schicke dir ein individuelles Angebot.
```

---

## 5. Q&A – selbst anlegen und beantworten

**Frage:** Wo hole ich die Technik ab?  
**Antwort:** Bei mir in der Magellanstraße 4, 70771 Leinfelden-Echterdingen – direkt an A8 und B27. Eine Ankündigung per E-Mail oder Telefon ist sinnvoll, dann ist alles bereit.

**Frage:** Bekomme ich eine Einweisung?  
**Antwort:** Ja. Bei der Abholung zeige ich dir Anschlüsse, Aufbau und die wichtigsten Einstellungen. So kannst du zu Hause direkt loslegen.

**Frage:** Sind Kabel und Zubehör enthalten?  
**Antwort:** Ja, die nötigen Kabel sind dabei. Details stehen in der jeweiligen Produktbeschreibung unter `/vermietung`; bei Fragen schreib mir einfach.

**Frage:** Wie schnell bekomme ich ein Angebot?  
**Antwort:** Ich melde mich in der Regel innerhalb von 12 Stunden. Für kurzfristige Anfragen ist oft noch Gerät frei – ruf mich einfach an.

**Frage:** Kann ich die Technik vorher ansehen?  
**Antwort:** Ja. Du kannst dir die Geräte bei der Abholung ansehen und ausprobieren. Einfach vorher kurz Bescheid geben.

**Frage:** Lieferst du auch an die Location?  
**Antwort:** Der Schwerpunkt liegt auf Abholung in Leinfelden-Echterdingen. Wenn du Anlieferung brauchst, schreib mir Ort und Termin – dann prüfe ich, ob das machbar ist.

**Frage:** Wie bezahle ich?  
**Antwort:** Bezahlung ist bei Abholung bar oder per PayPal möglich. Das wird im Angebot vorher festgehalten.

---

## 6. Beiträge – Vorlagen

**1 – Abholung statt Versand**  
Titel: `Technik vorher ansehen statt Überraschungspaket`  
Text:
```text
Bei mir holst du die Technik selbst ab und kannst sie vorher ansehen und ausprobieren. Ich erkläre dir kurz Aufbau und Bedienung – und du weißt genau, was du für deine Feier bekommst. Abholung in Leinfelden-Echterdingen, nach Absprache auch kurzfristig. Schreib mir einfach, was du brauchst.
```
CTA: `Technik ansehen → /vermietung`

**2 – Hochzeit / Filderraum**  
Titel: `Licht und Nebel für deine Hochzeit`  
Text:
```text
Für Hochzeiten im Raum Stuttgart und auf den Fildern vermiete ich Lichter und Nebelmaschinen, die einfach funktionieren. Ich stimme das Set mit dir ab und zeige dir bei der Abholung, wie du alles einstellst. Sag mir Datum und Gästezahl, dann schicke ich dir ein Angebot.
```
CTA: `Anfrage stellen → /vermietung#kontakt`

**3 – Review-Bezug**  
Titel: `„Alles war tadellos“ – danke für die Bewertung`  
Text:
```text
Eine Rückmeldung wie diese freut mich besonders: Kommunikation, Abholung und Technik haben gepasst. Genau darum geht es mir – du sollst dich auf deine Feier verlassen können. Danke an alle, die sich die Zeit für eine Bewertung nehmen.
```
CTA: `Bewertungen lesen → Website`

**4 – Kurzfristig**  
Titel: `Kurzfristig Technik gebraucht?`  
Text:
```text
Oft ist noch etwas frei, auch wenn die Feier schon nächste Woche ist. Ruf mich am besten direkt an – dann kann ich dir schnell sagen, was verfügbar ist. Ich melde mich aber auch auf E-Mail-Anfragen innerhalb von 12 Stunden.
```
CTA: `Jetzt anrufen → Telefon`

**5 – JBL Partybox**  
Titel: `JBL Partybox 300 + 320 mit Akku und Lightshow`  
Text:
```text
Für bis zu 80 Personen: zwei JBL Partyboxen mit Bluetooth, tiefem Bass und integrierter Lichtshow. Du holst sie in Echterdingen ab und bekommst alles Wichtige zur Bedienung direkt erklärt. Ab 80€ / Tag.
```
CTA: `Details → /vermietung/jbl-partybox-300-320`

---

## 7. Bildplan

| Nr. | Motiv | Hinweis |
|---|---|---|
| 1 | PA-Setup / ICOA-System | Tageslicht, aufgeräumt, als Titelbild |
| 2 | Logo oder Schriftzug | `Sound & Licht Stuttgart` |
| 3 | Abholraum mit Regal | Zeigt: echte Technik, keine Versandkiste |
| 4 | JBL Partyboxen | Nahansicht mit Bedienfeld |
| 5 | Licht + Nebel | Effektbild, nicht überbelichtet |
| 6 | Mikrofon & Mischpult | Detail der Kabel/Anschlüsse |
| 7 | DJ-Setup | Controller/Mischpult im Einsatz |
| 8 | Kabel & Zubehör | Sortiert zeigen – das nimmt die Angst vor fehlendem Zubehör |
| 9 | Übergabe/Einweisung | Nur mit Einwilligung der Person |
| 10 | Verpackung/Rückgabe | Koffer, Transport, ordentliche Rückgabe |
| 11 | Außenansicht Magellanstraße 4 | Parksituation/Hauseingang |
| 12 | Kurzvideo 20–30 s | Soundcheck oder Lichtkulisse, ohne Musikurheberrecht |

---

## 8. Antworten auf Bewertungen

**Kurz & positiv**
```text
Danke dir, {Vorname}! Das freut mich sehr. Ich hoffe, die Feier hat Spaß gemacht – meld dich gern wieder, wenn du nochmal Technik brauchst.
```

**Einweisung gelobt**
```text
Danke, {Vorname}! Schön, dass die Einweisung bei der Abholung geholfen hat. Genau dafür mache ich das persönlich. Bis hoffentlich bald wieder!
```

**Hochzeit / Vereinsfeier**
```text
Danke dir, {Vorname}! Hochzeiten und Vereinsfeiern liegen mir besonders am Herzen. Ich freue mich, dass alles gepasst hat, und wünsche euch weiterhin viel Freude mit den Bildern und Erinnerungen.
```

**Kritik / Problem**
```text
Danke für dein ehrliches Feedback, {Vorname}. Es tut mir leid, dass hier etwas nicht gepasst hat. Das möchte ich klären – ich melde mich direkt bei dir. Bitte schreib mir kurz, worum es genau ging, damit ich es beim nächsten Mal besser mache.
```

---

## 9. Review-Prozess nach jedem Verleih

1. Technik zurückgenommen und kurz geprüft.
2. Kunde mündlich fragen: „Hat alles gepasst?“
3. Bei Zufriedenheit: Google-eigenen Link zum Bewerten schicken (nie einen gekauften Bewertungsdienst).
4. Neue Bewertung innerhalb von 24–48 Stunden beantworten – Vorname einfügen, nicht die Bewertung wörtlich wiederholen.
5. `pnpm run update-reviews` ausführen (einmalig `pnpm run gmaps:login`; `--dry-run` für Probe).
6. Website-Text und `aggregateRating` ziehen automatisch mit.

---

## 10. Monatliche Kontrolle (15 Minuten)

- [ ] Anrufe, Routen, Website-Klicks und Suchbegriffe in den GBP-Insights notieren.
- [ ] UTM-Klicks mit Website-/GSC-Daten abgleichen.
- [ ] NAP gegen `seo-offsite.md` prüfen.
- [ ] Kategorien/Attribute gegen Angebot prüfen.
- [ ] Neue Fragen in Q&A beantworten.
- [ ] Ein Beitrag pro Woche, Fotos alle 2 Wochen aktualisieren.
- [ ] Alte Posts mit veralteten Preisen archivieren oder löschen.

---

## 11. Häufige Fehler

- Keyword-Stuffing im Business-Namen („PA Anlage mieten Stuttgart Holger“).
- Feste Preise ohne `ab` oder widersprüchliche Preise zwischen GBP und Website.
- „Wir“ in Service-Texten oder Bewertungsantworten.
- Stock-/KI-Bilder als Beleg für echte Verleih-Technik.
- Öffnungszeiten erfinden, obwohl nur nach Absprache abgeholt wird.
- Bewertungen kaufen, incentivieren oder mit Textbausteinen beantworten.
- GBP-Link nur auf die Startseite statt auf `/vermietung`.

---

## Referenzen

- `seo-offsite.md` – Rhythmus, NAP, UTM, Reviews-Pipeline
- `seo-improvement-plan.md` §1.2 – lokale Rankingfaktoren
- `docs/DESIGN.md` – Marken- und Bildsprache
- `src/content/products/*.yml` – aktuelle Geräte und `ab XX€ / Tag`
