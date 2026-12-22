import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projectsCollection = defineCollection({
  // The loader uses the frontmatter field `slug` as the entry id
  loader: glob({ pattern: '**/*.mdx', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      client: z.string(),
      description: z.string(),
      tags: z.array(z.string()),
      image: image(),
      thumbnail: image().optional(),
      image_alt: z.string(),
      isFeatured: z.boolean(),
      website: z.string().optional(),
      date: z.string(),
    }),
});

export const collections = {
  projects: projectsCollection,
};
