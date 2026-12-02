import { describe, expect, it } from 'vitest';
import { isPublished, sortProjects } from '../../src/lib/projects';

const p = (title: string, order: number, draft = false) => ({ data: { title, order, draft } });

describe('sortProjects', () => {
  it('sorts by order ascending', () => {
    const r = sortProjects([p('B', 2), p('A', 3), p('C', 1)]);
    expect(r.map((x) => x.data.title)).toEqual(['C', 'B', 'A']);
  });
  it('breaks ties alphabetically', () => {
    const r = sortProjects([p('Beta', 1), p('Alpha', 1)]);
    expect(r.map((x) => x.data.title)).toEqual(['Alpha', 'Beta']);
  });
  it('does not mutate the input', () => {
    const input = [p('B', 2), p('A', 1)];
    sortProjects(input);
    expect(input.map((x) => x.data.title)).toEqual(['B', 'A']);
  });
});

describe('isPublished', () => {
  it('excludes drafts', () => {
    expect([p('A', 1, true), p('B', 2)].filter(isPublished)).toHaveLength(1);
  });
  it('treats a missing draft flag as published', () => {
    expect(isPublished({ data: { title: 'A', order: 1 } })).toBe(true);
  });
});
