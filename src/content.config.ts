import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { file, glob } from 'astro/loaders';

const products = defineCollection({
  loader: glob({ pattern: '**/*.yml', base: 'src/content/products' }),
  schema: z.object({
    slug: z.string(),
    title: z.string(),
    image: z.string(),
    description: z.string(),
    category: z.enum(['Paket', 'Sound', 'Licht']),
    price: z.string(),
    priceValue: z.number(),
    isAddon: z.boolean().optional(),
    order: z.number().optional(),
    shortTitle: z.string().optional(),
    isNew: z.boolean().optional(),
    features: z.array(z.string()),
    detailPage: z.string().optional(),
    audienceTag: z.string().optional(),
    audienceDescription: z.string().optional(),
    personRange: z.string().optional(),
    setupTime: z.string().optional(),
    spotifyReady: z.boolean().optional(),
    micIncluded: z.boolean().optional(),
    lightIncluded: z.boolean().optional(),
    brands: z.array(z.string()).optional(),
  }),
});

const faqs = defineCollection({
  loader: file('src/data/faqs.json'),
  schema: z.object({
    id: z.string(),
    question: z.string(),
    answer: z.string(),
    tags: z.array(z.enum(['global', 'jbl', 'ld', 'licht', 'nebel'])).optional(),
    pages: z.array(z.string()).optional(),
  }),
});

const cities = defineCollection({
  loader: file('src/data/cities.json'),
  schema: z.object({
    name: z.string(),
    slug: z.string(),
    image: z.string(),
    title: z.string(),
    description: z.string(),
    primaryKeyword: z.string().optional(),
    seoTitle: z.string().optional(),
    metaDescription: z.string().optional(),
    distance: z.string().optional(),
    travelTime: z.string().optional(),
    areas: z
      .array(
        z.object({
          name: z.string(),
          km: z.string().optional(),
          travelTime: z.string().optional(),
          url: z.string().optional(),
        })
      )
      .optional(),
    // Prosa-Felder für dynamische City-Pages (optional, Defaults in Page)
    heroTitle: z.string().optional(),
    heroDescription: z.string().optional(),
    heroDetails: z.string().optional(),
    einzelTitle: z.string().optional(),
    einzelDescription: z.string().optional(),
    areasIntro: z.string().optional(),
    icoaTitle: z.string().optional(),
    icoaIntro: z.string().optional(),
    icoaEyebrow: z.string().optional(),
    contactDescription: z.string().optional(),
  }),
});

const ratgeber = defineCollection({
  loader: glob({ pattern: '**/*.md', base: 'src/content/ratgeber' }),
  schema: z.object({
    title: z.string(),
    headline: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    category: z.enum(['Karaoke', 'Ton & Aufbau', 'Licht', 'Planung']),
    image: z.string().default('/img/vermietung/karaoke-paket-hero.webp'),
    imageAlt: z.string(),
    lead: z.string(),
    relatedProducts: z.array(z.string()).default([]),
    faqs: z
      .array(
        z.object({
          question: z.string(),
          answer: z.string(),
        })
      )
      .default([]),
    draft: z.boolean().default(false),
  }),
});

export const collections = { products, faqs, cities, ratgeber };
