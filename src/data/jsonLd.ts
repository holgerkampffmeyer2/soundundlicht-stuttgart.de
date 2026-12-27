import googleReviews from './google-reviews.json';
import type { ProductData, BreadcrumbSegment, JsonLdItem } from '../lib/types';

export const SITE_URL = "https://soundundlicht-stuttgart.de";

export function absoluteUrl(path: string): string {
  if (!path) return path;
  try {
    return new URL(path, SITE_URL).href;
  } catch {
    return path;
  }
}

export const serviceArea = [
  { "@type": "City" as const, "name": "Stuttgart" },
  { "@type": "City" as const, "name": "Leinfelden-Echterdingen" },
  { "@type": "City" as const, "name": "Esslingen am Neckar" },
  { "@type": "City" as const, "name": "Tübingen" },
  { "@type": "City" as const, "name": "Böblingen" },
  { "@type": "City" as const, "name": "Filderstadt" },
  { "@type": "City" as const, "name": "Kirchheim unter Teck" },
  { "@type": "City" as const, "name": "Kornwestheim" },
  { "@type": "City" as const, "name": "Leonberg" },
  { "@type": "City" as const, "name": "Ludwigsburg" },
  { "@type": "City" as const, "name": "Nürtingen" },
  { "@type": "City" as const, "name": "Ostfildern" },
  { "@type": "City" as const, "name": "Reutlingen" },
  { "@type": "City" as const, "name": "Sindelfingen" },
  { "@type": "City" as const, "name": "Waiblingen" }
];

export const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": "https://soundundlicht-stuttgart.de/#business",
  "name": "Sound und Licht Stuttgart - Holger Kampffmeyer",
  "description": "Verleih von Musikanlagen, Partyboxen, Lichttechnik und Tontechnik im Großraum Stuttgart. Electronic Music DJ für Events, Feiern und Hochzeiten.",
  "url": "https://soundundlicht-stuttgart.de",
  "telephone": "+491711467491",
  "email": "info@soundundlicht-stuttgart.de",
  "image": "https://soundundlicht-stuttgart.de/img/header.webp",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Magellanstraße 4",
    "addressLocality": "Leinfelden-Echterdingen",
    "postalCode": "70771",
    "addressRegion": "Baden-Württemberg",
    "addressCountry": "DE"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": "48.6938",
    "longitude": "9.1539"
  },
  "openingHours": ["Mo 09:00-20:00", "Tu 09:00-20:00", "We 09:00-20:00", "Th 09:00-20:00", "Fr 09:00-20:00", "Sa 09:00-20:00", "Su 09:00-20:00"],
  "priceRange": "\u20ac\u20ac",
  "areaServed": serviceArea,
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": Number(googleReviews.ratingValue ?? 5).toFixed(1),
    "reviewCount": String(googleReviews.reviewCount ?? googleReviews.reviews.length),
    "bestRating": "5",
    "worstRating": "1"
  },
  "contactPoint": {
    "@type": "ContactPoint",
    "telephone": "+491711467491",
    "contactType": "customer service",
    "email": "info@soundundlicht-stuttgart.de",
    "availableLanguage": ["German", "English"]
  },
  "sameAs": [
    "https://www.facebook.com/holgerkampffmeyerdj",
    "https://www.instagram.com/djhulk_de",
    "https://www.youtube.com/@djhulk_de",
    "https://www.mixcloud.com/holger-kampffmeyer/",
    "https://holger-kampffmeyer.de"
  ]
};

export const siteNavigationJsonLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  "name": "Hauptnavigation",
  "itemListElement": [
    {
      "@type": "SiteNavigationElement",
      "position": 1,
      "name": "Startseite",
      "url": "https://soundundlicht-stuttgart.de/"
    },
    {
      "@type": "SiteNavigationElement",
      "position": 2,
      "name": "Vermietung",
      "url": "https://soundundlicht-stuttgart.de/vermietung"
    },
    {
      "@type": "SiteNavigationElement",
      "position": 3,
      "name": "Ratgeber",
      "url": "https://soundundlicht-stuttgart.de/ratgeber"
    },
    {
      "@type": "SiteNavigationElement",
      "position": 4,
      "name": "Kontakt",
      "url": "https://soundundlicht-stuttgart.de/#kontakt"
    }
  ]
};

export function serviceJsonLd(product: { title: string; description: string; priceValue?: number; features: string[] }, images: string[], areaServed: typeof serviceArea = serviceArea): JsonLdItem {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": product.title,
    "description": product.description,
    "image": images.map(absoluteUrl),
    "serviceType": "Veranstaltungstechnik-Vermietung",
    "areaServed": areaServed,
    "provider": { "@type": "LocalBusiness", "@id": "https://soundundlicht-stuttgart.de/#business" },
    ...(product.priceValue !== undefined
      ? {
          "offers": {
            "@type": "Offer",
            "priceCurrency": "EUR",
            "availability": "https://schema.org/InStock",
            "priceSpecification": {
              "@type": "UnitPriceSpecification",
              "price": product.priceValue,
              "priceCurrency": "EUR",
              "unitCode": "DAY"
            }
          }
        }
      : {})
  };
}

export const videoPublisherJsonLd = {
  "@type": "Organization",
  "name": "Sound und Licht Stuttgart - Holger Kampffmeyer",
  "logo": { "@type": "ImageObject", "url": "https://soundundlicht-stuttgart.de/img/djhulk_logo.webp" }
} as const;

export function videoJsonLd(
  videoId: string,
  title: string,
  description: string,
  thumbnailUrl: string,
  publisher: { '@type': 'Organization'; name: string; logo: { '@type': 'ImageObject'; url: string } },
  meta?: { uploadDate?: string; duration?: string }
): JsonLdItem {
  return {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    "name": title,
    "description": description,
    "thumbnailUrl": [absoluteUrl(thumbnailUrl)],
    "contentUrl": `https://www.youtube.com/watch?v=${videoId}`,
    "embedUrl": `https://www.youtube.com/embed/${videoId}`,
    "uploadDate": meta?.uploadDate ?? "2024-03-15T00:00:00+00:00",
    "duration": meta?.duration ?? "PT1M32S",
    "publisher": publisher
  };
}

function stripHtml(value: string): string {
  const entities: Record<string, string> = {
    "&nbsp;": " ",
    "&amp;": "&",
    "&quot;": '"',
    "&#39;": "'",
  };

  return value
    .replace(/<[^>]*>/g, " ")
    .replace(/&(nbsp|amp|quot|#39);/g, (entity) => entities[entity] ?? " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function faqPageJsonLd(faqs: { question: string; answer: string }[]): JsonLdItem {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map(faq => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": stripHtml(faq.answer)
      }
    }))
  };
}

export function articleJsonLd(article: {
  title: string;
  headline: string;
  description: string;
  image: string;
  url: string;
  datePublished: Date;
  dateModified?: Date;
  section: string;
}): JsonLdItem {
  const dateModified = article.dateModified ?? article.datePublished;
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": article.headline,
    "name": article.title,
    "description": article.description,
    "image": [absoluteUrl(article.image)],
    "url": absoluteUrl(article.url),
    "datePublished": article.datePublished.toISOString(),
    "dateModified": dateModified.toISOString(),
    "inLanguage": "de-DE",
    "articleSection": article.section,
    "author": { "@id": "https://soundundlicht-stuttgart.de/#person" },
    "publisher": { "@id": "https://soundundlicht-stuttgart.de/#organization" },
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": absoluteUrl(article.url)
    }
  };
}

export function breadcrumbJsonLd(segments: BreadcrumbSegment[]): JsonLdItem {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": segments.map((segment, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "name": segment.label,
      "item": segment.href ? absoluteUrl(segment.href) : undefined
    }))
  };
}

export function offerCatalogJsonLd(items: ProductData[]): JsonLdItem {
  const detailItems = items.filter(i => i.detailPage && !i.detailPage.includes('#'));
  return {
    "@context": "https://schema.org",
    "@type": "OfferCatalog",
    "name": "Vermietung Pakete & Einzelgeräte",
    "itemListElement": detailItems.map(item => ({
      "@type": "Offer",
      "itemOffered": {
        "@type": "Service",
        "name": item.title,
        "serviceType": "Veranstaltungstechnik-Vermietung",
        "areaServed": serviceArea
      },
      "priceCurrency": "EUR",
      "priceSpecification": {
        "@type": "UnitPriceSpecification",
        "price": item.priceValue,
        "priceCurrency": "EUR",
        "unitCode": "DAY"
      },
      "description": item.features.join(", ")
    }))
  };
}

export const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": "https://soundundlicht-stuttgart.de/#organization",
  "name": "Sound & Licht Stuttgart – Holger Kampffmeyer",
  "url": "https://soundundlicht-stuttgart.de",
  "logo": {
    "@type": "ImageObject",
    "url": "https://soundundlicht-stuttgart.de/img/djhulk_logo.webp"
  },
  "email": "info@soundundlicht-stuttgart.de",
  "telephone": "+491711467491",
  "founder": { "@id": "https://soundundlicht-stuttgart.de/#person" },
  "sameAs": [
    "https://www.facebook.com/holgerkampffmeyerdj",
    "https://www.instagram.com/djhulk_de",
    "https://www.youtube.com/@djhulk_de",
    "https://www.mixcloud.com/holger-kampffmeyer/",
    "https://holger-kampffmeyer.de"
  ]
};

export const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": "https://soundundlicht-stuttgart.de/#person",
  "name": "Holger Kampffmeyer",
  "jobTitle": "DJ & Verleih von Veranstaltungstechnik",
  "url": "https://soundundlicht-stuttgart.de",
  "worksFor": { "@id": "https://soundundlicht-stuttgart.de/#organization" },
  "sameAs": [
    "https://www.facebook.com/holgerkampffmeyerdj",
    "https://www.instagram.com/djhulk_de",
    "https://www.youtube.com/@djhulk_de",
    "https://www.mixcloud.com/holger-kampffmeyer/",
    "https://holger-kampffmeyer.de"
  ]
};

export const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": "https://soundundlicht-stuttgart.de/#website",
  "url": "https://soundundlicht-stuttgart.de",
  "name": "Sound & Licht Stuttgart",
  "inLanguage": "de-DE",
  "publisher": { "@id": "https://soundundlicht-stuttgart.de/#organization" },
  "potentialAction": {
    "@type": "SearchAction",
    "target": {
      "@type": "EntryPoint",
      "urlTemplate": "https://soundundlicht-stuttgart.de/?q={search_term_string}"
    },
    "query-input": "required name=search_term_string"
  }
};