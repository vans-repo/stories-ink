import { defineCollection, reference, z } from 'astro:content';
import { glob } from 'astro/loaders';
import { AGE_BANDS, FORMATS, LANGUAGES, TOPICS } from './config/vocab';

/* ---------- stories ---------- */

const edition = z
  .object({
    language: z.enum(LANGUAGES),
    /** Verified Selar product URL only. No URL → the page shows "Coming soon". */
    selarUrl: z.string().url().nullable().default(null),
    /** Verified prices only, in whole units (₦ and $). null = not confirmed. */
    price: z
      .object({
        NGN: z.number().int().positive().nullable().default(null),
        USD: z.number().positive().nullable().default(null),
      })
      .default({ NGN: null, USD: null }),
    isFree: z.boolean().default(false),
    available: z.boolean().default(false),
  })
  .refine((e) => !e.available || e.isFree || e.selarUrl, {
    message: 'A paid edition can only be marked available once it has a verified selarUrl.',
  });

const stories = defineCollection({
  loader: glob({ pattern: '**/*.{json,md}', base: './src/content/stories' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      ageBand: z.enum(AGE_BANDS),
      topics: z.array(z.enum(TOPICS)).min(1),
      /** Owner-approved text only. null = awaiting approval, page shows a neutral placeholder. */
      synopsis: z.string().nullable().default(null),
      description: z.string().nullable().default(null),
      /** A sentence or three taken word for word from the book, to whet the reader's appetite. Owner-supplied only. */
      excerpt: z.string().nullable().default(null),
      cover: image().optional(),
      coverAlt: z.string().optional(),
      previewImages: z.array(z.object({ src: image(), alt: z.string() })).default([]),
      formats: z.array(z.enum(FORMATS)).default([]),
      editions: z.array(edition).default([]),
      access: z.enum(['buy', 'free-email', 'free-open']).default('buy'),
      folklore: z
        .object({
          characters: z.array(z.string()).min(1),
          /** "Where this story comes from" text, with its sources. */
          note: z.string(),
        })
        .optional(),
      /** Featured chant / call-and-response, e.g. call "Who has hands?" response "We have hands!" */
      participation: z.object({ call: z.string(), response: z.string().optional() }).optional(),
      /** R.C may introduce or recommend the book; never inside the story text. */
      rcPick: z.string().optional(),
      relatedVideo: reference('videos').optional(),
      season: z.enum(['christmas']).optional(),
      featured: z.boolean().default(false),
      publishedAt: z.coerce.date().optional(),
      published: z.boolean().default(false),
    }),
});

/* ---------- experiences (Stories Ink Live) ---------- */

/** Unconfirmed logistics are null and render as "Confirmed when you enquire". */
const tbc = z.string().nullable().default(null);

const experiences = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/experiences' }),
  schema: z.object({
    title: z.string(),
    order: z.number().int(),
    summary: z.string(),
    settings: z.array(z.string()).default([]),
    flow: z
      .array(z.string())
      .default(['Welcome', 'Warm-up', 'Story', 'Participation', 'Closing']),
    duration: tbc,
    ages: tbc,
    groupSize: tbc,
    logistics: tbc,
    pricingNote: tbc,
    /** Story Project shows "Let's talk" until capacity is confirmed. */
    ctaLabel: z.string().default('Enquire'),
    published: z.boolean().default(false),
  }),
});

/* ---------- videos ---------- */

const videos = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/videos' }),
  schema: z.object({
    youtubeId: z.string().regex(/^[\w-]{11}$/, 'Must be an 11-character YouTube ID'),
    title: z.string(),
    series: z.enum(['letter-of-the-day', 'read-along', 'live-demo', 'other']),
    story: reference('stories').optional(),
    published: z.boolean().default(false),
  }),
});

/* ---------- faqs ---------- */

const faqs = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/faqs' }),
  schema: z.object({
    question: z.string(),
    answer: z.string(),
    group: z.enum(['families', 'organisations']),
    order: z.number().int().default(100),
    /** Answers that depend on unconfirmed [C] details stay unpublished. */
    published: z.boolean().default(false),
  }),
});

export const collections = { stories, experiences, videos, faqs };
