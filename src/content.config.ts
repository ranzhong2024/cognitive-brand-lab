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

export const collections = {
  essays,
};

export default {
  collections: {
    essays,
  },
};