import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const teoria = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/teoria' }),
  schema: z.object({
    title: z.string(),
    tags: z.array(z.string()).optional(),
    aliases: z.array(z.string()).optional(),
    orden: z.number().optional(),
  }),
});

const practicas = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/practicas' }),
  schema: z.object({
    title: z.string(),
    tags: z.array(z.string()).optional(),
    practica: z.number(),
    duracion: z.string(),
  }),
});

export const collections = { teoria, practicas };
