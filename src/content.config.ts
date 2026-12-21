import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import {
  achievementSchema,
  adrSchema,
  experienceSchema,
  profileSchema,
  projectSchema,
} from './lib/schemas';

const markdown = (base: string) => glob({ pattern: '**/*.md', base });

export const collections = {
  profile: defineCollection({ loader: markdown('./src/content/profile'), schema: profileSchema }),
  projects: defineCollection({ loader: markdown('./src/content/projects'), schema: projectSchema }),
  achievements: defineCollection({
    loader: markdown('./src/content/achievements'),
    schema: achievementSchema,
  }),
  experience: defineCollection({
    loader: markdown('./src/content/experience'),
    schema: experienceSchema,
  }),
  adrs: defineCollection({ loader: markdown('./src/content/adrs'), schema: adrSchema }),
};
