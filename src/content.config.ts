import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const menu = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/menu' }),
  schema: z.object({
    name: z.string(),
    category: z.string(),
    price: z.number().int().nonnegative(),
    description: z.string(),
    image: z.string().optional(),
    recommended: z.boolean().default(false),
    soldOut: z.boolean().default(false),
    order: z.number().default(99),
  }),
});

const news = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/news' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
  }),
});

const gallery = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/gallery' }),
  schema: z.object({
    title: z.string(),
    image: z.string(),
    caption: z.string().optional(),
    order: z.number().default(99),
  }),
});

const instagram = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/instagram' }),
  schema: z.object({
    title: z.string(),
    url: z.string().url(),
    order: z.number().default(99),
  }),
});

export const collections = { menu, news, gallery, instagram };
