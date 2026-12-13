import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const sourceSchema = z.object({
  label: z.string(),
  url: z.string().url(),
  publisher: z.string().optional(),
  date: z.string().optional(),
});

const videoSchema = z.object({
  label: z.string(),
  platform: z.enum(['tiktok', 'youtube', 'other']),
  url: z.string().url(),
  creator: z.string().optional(),
  note: z.string().optional(),
});

const terms = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/terms' }),
  schema: z.object({
    name: z.string(),
    aliases: z.array(z.string()).default([]),
    category: z.enum(['dance-step', 'style', 'production', 'slang', 'culture']),
    status: z.enum(['draft', 'published']).default('draft'),
    difficulty: z.number().int().min(1).max(5).optional(),
    summary: z.string().max(200),
    origin: z.string().optional(),
    tags: z.array(z.string()).default([]),
    related: z.array(z.string()).default([]),
    sources: z.array(sourceSchema).min(1),
    videos: z.array(videoSchema).default([]),
  }),
});

export const collections = { terms };
