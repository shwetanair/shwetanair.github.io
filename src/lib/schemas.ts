// Content schemas (M2). Plain zod (v3, the version Astro 5 uses) so they can be
// unit tested without Astro. If you upgrade to Astro 6, switch to zod 4.
import { z } from 'zod';

/** Month in YYYY-MM form. */
export const monthString = z.string().regex(/^\d{4}-(0[1-9]|1[0-2])$/, 'Use YYYY-MM');
const slug = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'Use lowercase-kebab-case');
const url = z.string().url();
const text = z.string().min(1);

export const projectSchema = z
  .object({
    title: text,
    summary: text.max(160),
    decision: text.max(200),
    role: text,
    kind: z.enum(['project', 'case-study']).default('project'),
    featured: z.boolean().default(false),
    order: z.number().int().default(0),
    tags: z.array(text).min(1),
    stack: z.array(text).default([]),
    links: z
      .object({ demo: url.optional(), repo: url.optional(), architecture: slug.optional() })
      .strict()
      .default({}),
    results: z.array(text).default([]),
    draft: z.boolean().default(false),
  })
  .strict();

export const experienceSchema = z
  .object({
    company: text,
    role: text,
    start: monthString,
    end: monthString.or(z.literal('present')).default('present'),
    location: z.string().optional(),
    summary: text,
    highlights: z.array(text).default([]),
  })
  .strict()
  .refine((e) => e.end === 'present' || e.end >= e.start, {
    message: 'end must not be before start',
    path: ['end'],
  });

export const achievementSchema = z
  .object({
    title: text,
    org: text,
    date: monthString,
    description: text,
    link: url.optional(),
    featured: z.boolean().default(false),
  })
  .strict();

// Registered as collections in M11 and M12.
export const adrSchema = z
  .object({
    title: text,
    status: z.enum(['proposed', 'accepted', 'superseded', 'deprecated']),
    date: monthString,
    project: slug,
    context: text,
    options: z.array(text).min(2),
    decision: text,
    consequences: text,
  })
  .strict();

export const postSchema = z
  .object({
    title: text,
    description: text.max(160),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    tags: z.array(text).default([]),
    draft: z.boolean().default(false),
  })
  .strict();
