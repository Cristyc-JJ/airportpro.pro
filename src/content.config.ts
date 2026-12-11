import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const articles = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/articles' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    slug: z.string(),
    category: z.enum(['年度核心专题', '套餐专题', '线路专题', '客户端专题', '风险与选购专题']),
    primaryKeyword: z.string(),
    secondaryKeywords: z.array(z.string()).default([]),
    pubDate: z.string(),
    updatedDate: z.string(),
    readingMinutes: z.number(),
    isHowTo: z.boolean().default(false),
    featured: z.boolean().default(false),
  }),
});

export const collections = { articles };
