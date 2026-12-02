import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { achievementSchema, experienceSchema, projectSchema } from './lib/schemas';

const markdown = (base: string) => glob({ pattern: '**/*.md', base });

export const collections = {
  projects: defineCollection({ loader: markdown('./src/content/projects'), schema: projectSchema }),
  achievements: defineCollection({
    loader: markdown('./src/content/achievements'),
    schema: achievementSchema,
  }),
  experience: defineCollection({
    loader: markdown('./src/content/experience'),
    schema: experienceSchema,
  }),
};
