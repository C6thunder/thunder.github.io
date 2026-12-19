import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const posts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    tags: z.array(z.string()).default([]),
    excerpt: z.string().default(''),
    author: z.string().optional(),
    passwordHash: z.string().optional(),
    format: z.enum(['markdown', 'html']).default('markdown')
  })
});

export const collections = { posts };
