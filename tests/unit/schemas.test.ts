import { describe, expect, it } from 'vitest';
import {
  achievementSchema,
  adrSchema,
  experienceSchema,
  monthString,
  postSchema,
  profileSchema,
  projectSchema,
} from '../../src/lib/schemas';

const project = {
  title: 'Demo',
  summary: 'Short summary.',
  decision: 'A decision.',
  role: 'Engineer',
  tags: ['react'],
};

describe('monthString', () => {
  it('accepts YYYY-MM', () => expect(monthString.safeParse('2024-03').success).toBe(true));
  it.each(['2024-13', '2024-3', '24-03', '2024-00', 'March 2024'])('rejects %s', (v) =>
    expect(monthString.safeParse(v).success).toBe(false),
  );
});

describe('projectSchema', () => {
  it('accepts a minimal project and applies defaults', () => {
    const r = projectSchema.parse(project);
    expect(r).toMatchObject({ kind: 'project', featured: false, order: 0, draft: false });
    expect(r.stack).toEqual([]);
    expect(r.links).toEqual({});
  });
  it('rejects a missing required field', () => {
    const rest: Partial<typeof project> = { ...project };
    delete rest.role;
    expect(projectSchema.safeParse(rest).success).toBe(false);
  });
  it('rejects empty tags', () =>
    expect(projectSchema.safeParse({ ...project, tags: [] }).success).toBe(false));
  it('rejects a summary over 160 characters', () =>
    expect(projectSchema.safeParse({ ...project, summary: 'x'.repeat(161) }).success).toBe(false));
  it('rejects an invalid demo URL', () =>
    expect(projectSchema.safeParse({ ...project, links: { demo: 'not a url' } }).success).toBe(
      false,
    ));
  it('rejects unknown keys (typos)', () =>
    expect(projectSchema.safeParse({ ...project, sumary: 'typo' }).success).toBe(false));
  it('rejects an unknown kind', () =>
    expect(projectSchema.safeParse({ ...project, kind: 'blog' }).success).toBe(false));
});

describe('experienceSchema', () => {
  const base = { company: 'Co', role: 'Eng', start: '2022-01', summary: 'Did things.' };
  it('defaults end to present', () => expect(experienceSchema.parse(base).end).toBe('present'));
  it('accepts an end after start', () =>
    expect(experienceSchema.safeParse({ ...base, end: '2023-02' }).success).toBe(true));
  it('rejects an end before start', () =>
    expect(experienceSchema.safeParse({ ...base, end: '2021-12' }).success).toBe(false));
  it('rejects a bad start month', () =>
    expect(experienceSchema.safeParse({ ...base, start: '2022-1' }).success).toBe(false));
});

describe('achievementSchema', () => {
  const base = { title: 'T', org: 'O', date: '2024-03', description: 'D' };
  it('accepts a valid achievement', () =>
    expect(achievementSchema.safeParse(base).success).toBe(true));
  it('rejects a bad link', () =>
    expect(achievementSchema.safeParse({ ...base, link: 'nope' }).success).toBe(false));
});

describe('adrSchema', () => {
  const base = {
    title: 'Pick an auth provider',
    status: 'accepted',
    date: '2026-12',
    project: 'members-paywall',
    context: 'Need auth.',
    options: ['Clerk', 'Better Auth'],
    decision: 'Better Auth.',
    consequences: 'More control, more to maintain.',
  };
  it('accepts a valid ADR', () => expect(adrSchema.safeParse(base).success).toBe(true));
  it('requires at least two options', () =>
    expect(adrSchema.safeParse({ ...base, options: ['Clerk'] }).success).toBe(false));
  it('rejects an unknown status', () =>
    expect(adrSchema.safeParse({ ...base, status: 'maybe' }).success).toBe(false));
  it('rejects a non-kebab project slug', () =>
    expect(adrSchema.safeParse({ ...base, project: 'Members Paywall' }).success).toBe(false));
});

describe('postSchema', () => {
  it('coerces dates and defaults tags and draft', () => {
    const r = postSchema.parse({ title: 'Hi', description: 'A post.', date: '2026-12-01' });
    expect(r.date).toBeInstanceOf(Date);
    expect(r.tags).toEqual([]);
    expect(r.draft).toBe(false);
  });
});

describe('profileSchema', () => {
  const base = {
    name: 'Ada',
    role: 'Engineer',
    headline: 'Builds things.',
    intro: 'Intro.',
    description: 'Portfolio.',
    about: ['One paragraph.'],
    skills: [{ group: 'Frontend', items: ['React'] }],
  };
  it('accepts a valid profile and defaults social', () => {
    const r = profileSchema.parse(base);
    expect(r.social).toEqual([]);
  });
  it('rejects a headline over 120 characters', () =>
    expect(profileSchema.safeParse({ ...base, headline: 'x'.repeat(121) }).success).toBe(false));
  it('rejects an intro over 160 characters', () =>
    expect(profileSchema.safeParse({ ...base, intro: 'x'.repeat(161) }).success).toBe(false));
  it('rejects more than three about paragraphs', () =>
    expect(profileSchema.safeParse({ ...base, about: ['a', 'b', 'c', 'd'] }).success).toBe(false));
  it('rejects an empty skill group', () =>
    expect(profileSchema.safeParse({ ...base, skills: [{ group: 'X', items: [] }] }).success).toBe(
      false,
    ));
  it('rejects an invalid email', () =>
    expect(profileSchema.safeParse({ ...base, email: 'nope' }).success).toBe(false));
});
