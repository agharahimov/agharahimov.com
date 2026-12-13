import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { categories } from './site';

const summary = z.object({
  title: z.string().min(1),
  description: z.string().min(1),
});

const ordered = summary.extend({ order: z.number().int().positive() });

const projects = defineCollection({
  loader: glob({ base: './src/content/projects', pattern: '*.md' }),
  schema: ordered.extend({
    stack: z.array(z.string().min(1)).min(1),
    repository: z.url(),
    demo: z.url().optional(),
    year: z.number().int().min(1900).optional(),
    screenshots: z.array(z.object({
      src: z.string().startsWith('/images/'),
      alt: z.string().min(1),
      width: z.number().int().positive(),
      height: z.number().int().positive(),
      caption: z.string().optional(),
    })).default([]),
  }),
});

const academic = defineCollection({
  loader: glob({ base: './src/content/academic', pattern: '*.md' }),
  schema: ordered,
});

const blog = defineCollection({
  loader: glob({ base: './src/content/blog', pattern: '*.md' }),
  schema: ({ image }) => summary.extend({
    category: z.enum(categories),
    date: z.coerce.date(),
    draft: z.boolean().default(false),
    cover: z.object({ src: image(), alt: z.string().min(1) }).optional(),
  }),
});

export const collections = { projects, academic, blog };
