// Content schemas (M2). Plain zod (v4, matching Astro 6 and later) so they can be
// unit tested without Astro.
import { z } from 'zod';

/** Month in YYYY-MM form. */
export const monthString = z.string().regex(/^\d{4}-(0[1-9]|1[0-2])$/, 'Use YYYY-MM');
/** Year or month: YYYY or YYYY-MM. */
export const partialDate = z.string().regex(/^\d{4}(-(0[1-9]|1[0-2]))?$/, 'Use YYYY or YYYY-MM');
const slug = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'Use lowercase-kebab-case');
const url = z.url();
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
    start: partialDate,
    end: partialDate.or(z.literal('present')).default('present'),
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
    date: partialDate.optional(),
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

export const profileSchema = z
  .object({
    name: text,
    role: text,
    headline: text.max(120),
    intro: text.max(160),
    description: text.max(160),
    about: z.array(text).min(1).max(3),
    skills: z.array(z.object({ group: text, items: z.array(text).min(1) }).strict()).min(1),
    resumeUrl: z.string().optional(),
    email: z.email().optional(),
    formEndpoint: url.optional(),
    social: z
      .array(
        z
          .object({
            name: text,
            url,
            hoverColor: z.string().regex(/^#[0-9a-fA-F]{6}$/, 'Use a 6-digit hex colour'),
            path: text,
          })
          .strict(),
      )
      .default([]),
  })
  .strict();

export const resumeSchema = z
  .object({
    summary: text,
    education: z
      .array(
        z
          .object({ degree: text, school: text, location: text.optional(), date: partialDate })
          .strict(),
      )
      .min(1),
    additional: z.array(text).default([]),
  })
  .strict();
