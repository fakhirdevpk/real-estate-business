import { defineCollection, z } from 'astro:content';
import { file, glob } from 'astro/loaders';

// Option A: A folder of individual YAML files (e.g., src/data/services/web-design.yaml)
const services = defineCollection({
  loader: glob({ pattern: '**/*.yaml', base: './src/data/services' }),
  schema: z.object({
    title: z.string(),
    pricePkr: z.number(),
    features: z.array(z.string()),
  }),
});

// Option B: A single YAML file containing a list of items (each item needs an `id` field)
const tiers = defineCollection({
  loader: file('src/data/tiers.yaml'),
  schema: z.object({
    id: z.string(),
    name: z.string(),
    budget: z.number(),
  }),
});

export const collections = { services, tiers };