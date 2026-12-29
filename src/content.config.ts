import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const essays = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/data/essays' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    seoTitle: z.string().optional(),
    seoDescription: z.string().optional(),
    module: z.enum(['BrandOS', 'M1', 'M2', 'M3', 'M4', 'M5', 'M6', 'Dispatch', 'Growth']),
    moduleName: z.string(),
    pubDate: z.coerce.date(),
    fieldGuide: z.boolean().optional(),
    readingTime: z.string().default('12 min read'),
    tags: z.array(z.string()).default([]),
    featured: z.boolean().default(false),
    author: z.string().default('Ran'),
    lang: z.enum(['zh', 'en']).default('zh'),
    coverImage: z.string().optional(),
    coverAlt: z.string().optional(),
    relatedSlugs: z.array(z.string()).optional(),
    citations: z
      .array(
        z.object({
          name: z.string(),
          author: z.string().optional(),
          year: z.string().optional(),
          url: z.string(),
        })
      )
      .optional(),
    faqs: z
      .array(
        z.object({
          question: z.string(),
          answer: z.string(),
        })
      )
      .optional(),
  }),
});

const guides = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/data/guides' }),
  schema: z.object({
    title: z.string(),
    subtitle: z.string().optional(),
    description: z.string(),
    seoTitle: z.string(),
    seoDescription: z.string(),
    guideNumber: z.string().default('01'),
    categoryLabel: z.string(),
    module: z.enum(['BrandOS', 'M1', 'M2', 'M3', 'M4', 'M5', 'M6']).default('M5'),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    readingTime: z.string().default('22 分钟深度实战'),
    author: z.string().default('钟然'),
    lang: z.enum(['zh', 'en']).default('zh'),
    coverImage: z.string(),
    coverAlt: z.string(),
    calculatorType: z.enum(['shopify-cro', 'geo', 'none']).default('none'),
    benchmarks: z
      .array(
        z.object({
          value: z.string(),
          label: z.string(),
          source: z.string(),
          tone: z.enum(['cyan', 'emerald', 'rose', 'amber']).default('cyan'),
        })
      )
      .default([]),
    beforeAfter: z
      .object({
        beforeTitle: z.string(),
        beforeItems: z.array(z.string()),
        afterTitle: z.string(),
        afterItems: z.array(z.string()),
      })
      .optional(),
    fitList: z
      .object({
        goodTitle: z.string(),
        goodItems: z.array(z.string()),
        notTitle: z.string(),
        notItems: z.array(z.string()),
      })
      .optional(),
    tags: z.array(z.string()).default([]),
    relatedEssaySlugs: z.array(z.string()).default([]),
    citations: z
      .array(
        z.object({
          name: z.string(),
          author: z.string().optional(),
          year: z.string().optional(),
          url: z.string(),
        })
      )
      .default([]),
    faqs: z
      .array(
        z.object({
          question: z.string(),
          answer: z.string(),
        })
      )
      .default([]),
  }),
});

export const collections = {
  essays,
  guides,
};

export default {
  collections: {
    essays,
    guides,
  },
};
