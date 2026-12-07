import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const artikel = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/artikel' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    kategori: z
      .enum(['Panduan', 'Studi Kasus', 'Software House', 'Teknologi'])
      .default('Panduan'),
    penulis: z.string().default('Tim Kersen'),
    draft: z.boolean().default(false),
    faq: z
      .array(z.object({ tanya: z.string(), jawab: z.string() }))
      .optional(),
  }),
});

export const collections = { artikel };
