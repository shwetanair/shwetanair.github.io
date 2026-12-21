import { describe, expect, it } from 'vitest';
import { isEmbeddableDemo } from '../../src/lib/demo';

describe('isEmbeddableDemo', () => {
  it('accepts https demos', () => {
    expect(isEmbeddableDemo('https://demo.example.com/app')).toBe(true);
  });
  it('refuses http, javascript and data URLs', () => {
    expect(isEmbeddableDemo('http://demo.example.com')).toBe(false);
    expect(isEmbeddableDemo('javascript:alert(1)')).toBe(false);
    expect(isEmbeddableDemo('data:text/html,hi')).toBe(false);
  });
  it('refuses strings that are not URLs', () => {
    expect(isEmbeddableDemo('not a url')).toBe(false);
  });
});
