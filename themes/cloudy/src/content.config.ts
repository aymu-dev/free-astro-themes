// Content collections: the sample blog posts in src/content/blog/*.md.
// Astro 7: collections use the glob() loader and the schema comes from astro/zod.
// src/lib/content.ts turns the entries into the plain props the sections take.
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { photos } from './data/photos';

const photoKeys = Object.keys(photos) as [keyof typeof photos, ...(keyof typeof photos)[]];

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string().min(1).max(120),
    /** Short summary for search engines and social cards. */
    description: z.string().min(1).max(200),
    date: z.coerce.date(),
    /** Key of a photo in src/data/photos.ts used as the cover. */
    cover: z.enum(photoKeys),
    /** Larger opening paragraph shown above the body on the post page. */
    lead: z.string().optional(),
    /** Order in the blog grid (lowest first). */
    order: z.number().int().default(0),
    /** Drafts are left out of the blog list and the generated pages. */
    draft: z.boolean().default(false),
  }),
});

export const collections = { blog };
