import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

export const collections = {
  problems: defineCollection({
    loader: glob({ pattern: '*.md', base: './src/content/problems' }),
    schema: z.object({
      date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
      problem: z.string().regex(/^[A-Z]+\d+$/),
      title: z.string(),
      difficulty: z.enum(['普及+/提高−', '提高', '提高+/省选−', '省选/NOI−']),
      tags: z.array(z.string()).min(1),
    }),
  }),
};

