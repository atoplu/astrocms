import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const settings = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/settings' }),
  schema: z.looseObject({}),
});

const products = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/products' }),
  schema: z.object({
    title: z.string(),
    sku: z.string(),
    category: z.string(),
    summary: z.string(),
    image: z.string(),
    gallery: z
      .array(
        z.object({
          image: z.string(),
          alt: z.string().default(''),
        })
      )
      .optional(),
    specs: z
      .array(
        z.object({
          label: z.string(),
          value: z.string(),
        })
      )
      .default([]),
    highlights: z.array(z.string()).default([]),
    catalogPdf: z.string().optional(),
    featured: z.boolean().default(false),
    order: z.number().default(0),
    draft: z.boolean().default(false),
  }),
});

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    client: z.string(),
    location: z.string(),
    year: z.union([z.number(), z.string()]),
    sector: z.string(),
    summary: z.string(),
    image: z.string(),
    gallery: z
      .array(
        z.object({
          image: z.string(),
          alt: z.string().default(''),
        })
      )
      .optional(),
    metrics: z
      .array(
        z.object({
          label: z.string(),
          value: z.string(),
        })
      )
      .optional(),
    featured: z.boolean().default(false),
    order: z.number().default(0),
  }),
});

const pages = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/pages' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    heroSubtitle: z.string().optional(),
    heroImage: z.string().optional(),
    showInNav: z.boolean().default(false),
    navOrder: z.number().default(99),
    sections: z
      .array(
        z.object({
          title: z.string(),
          text: z.string(),
          icon: z.string().optional(),
        })
      )
      .optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { settings, products, projects, pages };
