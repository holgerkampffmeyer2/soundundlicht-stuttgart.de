export type RechnerMode = 'musik' | 'rede' | 'outdoor';

export interface RechnerProduct {
  slug: string;
  title: string;
  detailPage: string;
  price: string;
  personRange: string;
}

export interface RechnerRecommendation {
  primary: RechnerProduct;
  alternative?: RechnerProduct;
  reason: string;
  alternativeReason?: string;
  note?: string;
}

export const RECHNER_PRODUCTS: Record<string, RechnerProduct> = {
  'jbl-partybox-300-320': {
    slug: 'jbl-partybox-300-320',
    title: 'JBL Partyboxen (Paar)',
    detailPage: '/vermietung/jbl-partybox-300-320',
    price: 'ab 80€',
    personRange: 'bis ca. 50 Personen',
  },
  'partypaket-stuttgart': {
    slug: 'partypaket-stuttgart',
    title: 'Partypaket',
    detailPage: '/vermietung/partypaket-stuttgart',
    price: 'ab 160€',
    personRange: '30–50 Personen',
  },
  'akku-party-paket': {
    slug: 'akku-party-paket',
    title: 'Akku-Party-Paket',
    detailPage: '/vermietung/akku-party-paket',
    price: 'ab 170€',
    personRange: '30–80 Personen',
  },
  'ld-icoa-top-paar': {
    slug: 'ld-icoa-top-paar',
    title: 'ICOA Top-Paar',
    detailPage: '/vermietung/ld-icoa-top-paar',
    price: 'ab 100€',
    personRange: '30–80 Personen',
  },
  'ld-maui-28g3': {
    slug: 'ld-maui-28g3',
    title: 'LD Maui 28 G3 (Paar)',
    detailPage: '/vermietung/ld-maui-28g3',
    price: 'ab 120€',
    personRange: 'bis ca. 150 Personen',
  },
  'ld-icoa-party-paket': {
    slug: 'ld-icoa-party-paket',
    title: 'ICOA Partypaket XL',
    detailPage: '/vermietung/ld-icoa-party-paket',
    price: 'ab 130€',
    personRange: '60–120 Personen',
  },
  'ld-icoa-club-paket': {
    slug: 'ld-icoa-club-paket',
    title: 'ICOA Club-Paket',
    detailPage: '/vermietung/ld-icoa-club-paket',
    price: 'ab 150€',
    personRange: '100–200 Personen',
  },
  'veranstaltungspaket-stuttgart': {
    slug: 'veranstaltungspaket-stuttgart',
    title: 'Veranstaltungspaket',
    detailPage: '/vermietung/veranstaltungspaket-stuttgart',
    price: 'ab 200€',
    personRange: '80–150 Personen',
  },
};

const P = RECHNER_PRODUCTS;

function clampPersons(persons: number): number {
  if (!Number.isFinite(persons)) return 50;
  return Math.min(200, Math.max(10, Math.round(persons)));
}

export function getRecommendation(personsInput: number, mode: RechnerMode): RechnerRecommendation {
  const persons = clampPersons(personsInput);

  if (mode === 'outdoor') {
    if (persons <= 80) {
      return {
        primary: P['akku-party-paket'],
        alternative: P['jbl-partybox-300-320'],
        reason: 'Akkubetrieben, ohne Stromanschluss und schnell aufgebaut – ideal für Garten, Terrasse oder Park.',
        alternativeReason: 'Die reine Boxen-Option, wenn du nur Musik ohne Lichtpaket brauchst.',
        note: 'Bei voller Lautstärke sinkt die Akkulaufzeit. Für lange Abende plane ich gern eine Powerstation mit ein.',
      };
    }
    if (persons <= 120) {
      return {
        primary: P['ld-icoa-party-paket'],
        alternative: P['ld-icoa-club-paket'],
        reason: 'Für diese Gästezahl draußen brauchst du mehr Schalldruck. Das ICOA-Set bringt den nötigen Bass.',
        alternativeReason: 'Wenn es richtig nach Tanzfläche klingen soll oder mehr als 100 Gäste kommen.',
        note: 'Draußen ohne Steckdose brauchst du dafür eine passende Stromquelle (z. B. Powerstation oder Generator). Schreib mir kurz die Location, dann plane ich das mit dir.',
      };
    }
    return {
      primary: P['ld-icoa-club-paket'],
      alternative: P['ld-icoa-party-paket'],
      reason: 'Für große Open-Air-Runden liefert das Club-Paket den Druck, der draußen sonst schnell verpufft.',
      alternativeReason: 'Die kompaktere Variante, wenn es etwas kleiner ausfällt oder der Transport enger ist.',
      note: 'Für den Outdoor-Betrieb ist ein stabiler 230-V-Stromanschluss (getrennte Stromkreise) nötig. Ich helfe dir bei der Planung.',
    };
  }

  if (mode === 'rede') {
    if (persons <= 50) {
      return {
        primary: P['ld-icoa-top-paar'],
        alternative: P['ld-maui-28g3'],
        reason: 'Für klare Sprache und Hintergrundmusik reicht ein sauberes Top-Paar – kompakt und schnell aufgebaut.',
        alternativeReason: 'Wenn du eine besonders gleichmäßige Abstrahlung im Raum willst.',
      };
    }
    if (persons <= 100) {
      return {
        primary: P['ld-maui-28g3'],
        alternative: P['ld-icoa-top-paar'],
        reason: 'Die Säulen-PA verteilt Sprache sehr gleichmäßig – ideal für Reden, Empfänge und Dinner.',
        alternativeReason: 'Reicht gut, wenn vor allem gesprochen wird und wenig Musik läuft.',
      };
    }
    if (persons <= 150) {
      return {
        primary: P['ld-maui-28g3'],
        alternative: P['veranstaltungspaket-stuttgart'],
        reason: 'Für elegante Veranstaltungen bis ca. 150 Personen trägt die MAUI Reden und Musik sauber durch den Raum.',
        alternativeReason: 'Das Komplettset, wenn du Licht, Mikrofon und Mischpult direkt mit dabei haben willst.',
      };
    }
    return {
      primary: P['ld-icoa-club-paket'],
      alternative: P['ld-maui-28g3'],
      reason: 'Ab dieser Größe braucht es mehr Reserven, damit Ansagen und Musik überall ankommen.',
      alternativeReason: 'Für eher ruhige Gala-Setups mit Fokus auf Sprache kann ein MAUI-Paar passen.',
      note: 'Ab ca. 150 Personen hängt die richtige Wahl stark an Raum und Programm. Schreib mir die Eckdaten, dann stimme ich das Setup ab.',
    };
  }

  // mode === 'musik'
  if (persons <= 30) {
    return {
      primary: P['jbl-partybox-300-320'],
      alternative: P['partypaket-stuttgart'],
      reason: 'Für kleine Feiern liefert ein Partyboxen-Paar satten Sound ohne großen Aufbau.',
      alternativeReason: 'Wenn du Licht und Mikrofon als fertiges Set dazubuchen willst.',
    };
  }
  if (persons <= 50) {
    return {
      primary: P['partypaket-stuttgart'],
      alternative: P['jbl-partybox-300-320'],
      reason: 'Das komplette Set für Geburtstage und Hauspartys – Sound, Licht und Mikrofon passen zusammen.',
      alternativeReason: 'Wenn du nur die Lautsprecher brauchst und kein Lichtpaket willst.',
    };
  }
  if (persons <= 80) {
    return {
      primary: P['ld-icoa-party-paket'],
      alternative: P['ld-maui-28g3'],
      reason: 'Mehr Headroom und echter Bass für eine volle Tanzfläche – ohne dass die Anlage ans Limit geht.',
      alternativeReason: 'Wenn du eher ausgewogenen Klang für Mischung aus Musik und Reden suchst.',
    };
  }
  if (persons <= 120) {
    return {
      primary: P['ld-icoa-party-paket'],
      alternative: P['ld-icoa-club-paket'],
      reason: 'Das 2.1-Set trägt Musik und Bass sauber bis ca. 120 Personen.',
      alternativeReason: 'Wenn es club-mäßig lauter werden soll oder der Bass mehr Druck braucht.',
    };
  }
  return {
    primary: P['ld-icoa-club-paket'],
    alternative: P['ld-maui-28g3'],
    reason: 'Zwei Subwoofer geben dir die Reserve für volle Tanzflächen und lange Partynächte.',
    alternativeReason: 'Für elegantere Events bis ca. 150 Personen mit Fokus auf klare Sprache.',
  };
}

export function formatPersonsLabel(persons: number): string {
  const p = clampPersons(persons);
  return `${p} Personen`;
}

export const RECHNER_MODES: { value: RechnerMode; label: string }[] = [
  { value: 'musik', label: 'Musik & Tanz' },
  { value: 'rede', label: 'Rede & Hintergrund' },
  { value: 'outdoor', label: 'Draußen ohne Strom' },
];
