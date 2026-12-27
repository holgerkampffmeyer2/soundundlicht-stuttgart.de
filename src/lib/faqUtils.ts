import faqsData from '../data/faqs.json';
import citiesData from '../data/cities.json';

export const FAQ_TAGS = ['global', 'jbl', 'ld', 'licht', 'nebel'];
const TOPIC_TAGS = ['jbl', 'ld', 'licht', 'nebel'];

const PAGE_TAGS: Record<string, string[]> = {
  'jbl-partybox-300-320': ['jbl'],
  'akku-party-paket': ['jbl'],
  'partypaket-stuttgart': ['jbl'],
  'karaoke-paket': ['jbl'],
  'ld-maui-28g3': ['ld'],
  'ld-systems-icoa-series': ['ld'],
  'ld-icoa-club-paket': ['ld'],
  'ld-icoa-party-paket': ['ld'],
  'ld-icoa-top-paar': ['ld'],
  'djpaket-fildern': ['ld'],
  'veranstaltungspaket-stuttgart': ['ld'],
  'led-scheinwerfer': ['licht'],
  'led-par-14leds': ['licht'],
  'partylicht-moving-head': ['licht'],
  'max-party-bar': ['licht'],
  'led-bossfx-nebelmaschine': ['licht', 'nebel'],
  'kls-laser-bar': ['licht', 'nebel'],
  nebelmaschinen: ['licht', 'nebel'],
};

export interface FaqEntry {
  id: string;
  question: string;
  answer: string;
  tags?: string[];
  pages?: string[];
}

interface CityData {
  slug: string;
  name: string;
  distance: string;
  travelTime: string;
  areas?: Array<{ name: string; km: string; travelTime: string }>;
}

/**
 * Get city data by slug from cities.json
 */
function getCityData(slug: string): CityData | undefined {
  return citiesData.find((c: CityData) => c.slug === slug);
}

/**
 * Generate standard city FAQs from city data (template-based)
 * These replace the 5 hardcoded FAQs per city in faqs.json
 */
function generateCityTemplateFaqs(city: CityData): FaqEntry[] {
  const { name, slug, distance, travelTime } = city;
  const baseId = `city-template-${slug}`;

  return [
    {
      id: `${baseId}-anfahrt`,
      question: `Wie komme ich von ${name} zu dir nach Leinfelden-Echterdingen?`,
      answer: `Von ${name} aus erreichst du mich in ungefähr ${travelTime} über die A8 Richtung Stuttgart/München. Mein Standort ist die Magellanstraße 4 in 70771 Leinfelden-Echterdingen, direkt an der A8/B27. <a href='/ratgeber/pa-anlage-transport-auto-abholung' class='text-[var(--color-accent)] hover:underline'>Ratgeber: Transport im Auto</a>.`,
      tags: ['city-template'],
      pages: [slug],
    },
    {
      id: `${baseId}-mietbar`,
      question: `Kann ich als Kunde aus ${name} Technik bei dir mieten?`,
      answer: `Ja. ${name} liegt ${distance} von Leinfelden-Echterdingen entfernt. Du holst die Technik dort ab, bekommst eine Einweisung und nimmst sie direkt mit. <a href='/vermietung' class='text-[var(--color-accent)] hover:underline'>Zur Vermietungsübersicht</a>.`,
      tags: ['city-template'],
      pages: [slug],
    },
    {
      id: `${baseId}-lieferung`,
      question: `Lieferst du auch nach ${name}?`,
      answer: `Ja. Auf Anfrage liefere ich die Technik gegen eine Lieferpauschale nach ${name} und Umgebung. Bei deiner Buchungsanfrage nenne mir Ort und Mietzeitraum. <a href='/vermietung/pakete' class='text-[var(--color-accent)] hover:underline'>Pakete ansehen</a>.`,
      tags: ['city-template'],
      pages: [slug],
    },
    {
      id: `${baseId}-empfehlung`,
      question: `Welche Technik empfiehlst du für eine Feier in ${name}?`,
      answer: `Für kleinere Feiern bis 50 Personen passe ich das <a href='/vermietung/partypaket-stuttgart' class='text-[var(--color-accent)] hover:underline'>Partypaket</a> mit JBL-Partyboxen an. Für größere Feiern bis 150 Personen eignen sich das <a href='/vermietung/djpaket-fildern' class='text-[var(--color-accent)] hover:underline'>DJ-Paket</a> oder das <a href='/vermietung/veranstaltungspaket-stuttgart' class='text-[var(--color-accent)] hover:underline'>Veranstaltungspaket</a>. Ich frage zuerst nach Raum und Gästezahl. <a href='/ratgeber/welche-pa-anlage-fuer-wie-viele-personen' class='text-[var(--color-accent)] hover:underline'>Ratgeber: Welche PA-Anlage für wie viele Personen?</a>.`,
      tags: ['city-template'],
      pages: [slug],
    },
    {
      id: `${baseId}-entfernung`,
      question: `Wie weit ist Leinfelden-Echterdingen von ${name} entfernt?`,
      answer: `Leinfelden-Echterdingen liegt ${distance} von ${name} entfernt. Die Fahrt dauert ungefähr ${travelTime} über die A8. <a href='/vermietung' class='text-[var(--color-accent)] hover:underline'>Zur Vermietungsübersicht</a>.`,
      tags: ['city-template'],
      pages: [slug],
    },
  ];
}

/**
 * Generate area/neighbor-town FAQs from city.areas
 * These replace the "Wie komme ich von [Ortsteil]..." FAQs
 */
function generateCityAreaFaqs(city: CityData): FaqEntry[] {
  if (!city.areas || city.areas.length === 0) return [];

  const { slug } = city;
  const baseId = `city-area-${slug}`;

  return city.areas.flatMap((area, _index) => [
    {
      id: `${baseId}-${area.name.toLowerCase().replace(/\s+/g, '-')}-anfahrt`,
      question: `Wie komme ich von ${area.name} zu dir nach Leinfelden-Echterdingen?`,
      answer: `Von ${area.name} aus brauchst du ungefähr ${area.travelTime} über die A8/B27 nach Leinfelden-Echterdingen. Mein Standort ist die Magellanstraße 4. <a href='/ratgeber/pa-anlage-transport-auto-abholung' class='text-[var(--color-accent)] hover:underline'>Ratgeber: Transport im Auto</a>.`,
      tags: ['city-template', 'city-area'],
      pages: [slug],
    },
    {
      id: `${baseId}-${area.name.toLowerCase().replace(/\s+/g, '-')}-entfernung`,
      question: `Wie weit ist Leinfelden-Echterdingen von ${area.name} entfernt?`,
      answer: `Leinfelden-Echterdingen liegt ${area.km} von ${area.name} entfernt. Die Fahrt dauert ungefähr ${area.travelTime}. <a href='/vermietung' class='text-[var(--color-accent)] hover:underline'>Zur Vermietungsübersicht</a>.`,
      tags: ['city-template', 'city-area'],
      pages: [slug],
    },
  ]);
}

export function getFaqsForPage(currentPage: string): FaqEntry[] {
  const pageTags = PAGE_TAGS[currentPage] ?? [];
  const city = getCityData(currentPage);

  // Base FAQs from faqs.json (global + topic-tagged + manually assigned pages)
  const baseFaqs = faqsData.filter((faq: FaqEntry) => {
    const tags = faq.tags ?? [];

    if (tags.includes('global')) return true;

    const topicTags = tags.filter((tag) => TOPIC_TAGS.includes(tag));
    if (topicTags.length > 0 && pageTags.length > 0) {
      return topicTags.some((tag) => pageTags.includes(tag));
    }

    // For city pages, we'll handle template FAQs separately
    // Only include manually assigned FAQs that are NOT template-generated
    if (city && faq.pages?.includes(currentPage)) {
      const templateIds = new Set([
        `city-template-${currentPage}-anfahrt`,
        `city-template-${currentPage}-mietbar`,
        `city-template-${currentPage}-lieferung`,
        `city-template-${currentPage}-empfehlung`,
        `city-template-${currentPage}-entfernung`,
        ...(city.areas?.flatMap((area) => [
          `city-area-${currentPage}-${area.name.toLowerCase().replace(/\s+/g, '-')}-anfahrt`,
          `city-area-${currentPage}-${area.name.toLowerCase().replace(/\s+/g, '-')}-entfernung`,
        ]) ?? []),
      ]);
      if (templateIds.has(faq.id)) return false;
      if (tags.includes('global')) return false; // already included above
      return true;
    }

    return faq.pages?.includes(currentPage) ?? false;
  });

  // Add template-generated city FAQs if this is a city page
  if (city) {
    const templateFaqs = [
      ...generateCityTemplateFaqs(city),
      ...generateCityAreaFaqs(city),
    ];
    return [...baseFaqs, ...templateFaqs];
  }

  return baseFaqs;
}