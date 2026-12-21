import { describe, expect, it } from 'vitest';
import { validateContact } from '../../src/lib/contact';

const valid = { name: 'Ada', email: 'ada@example.com', message: 'Hello there, nice site.' };

describe('validateContact', () => {
  it('accepts a complete message', () => {
    expect(validateContact(valid)).toEqual({ ok: true, spam: false, errors: {} });
  });

  it('rejects a name shorter than two characters after trimming', () => {
    const r = validateContact({ ...valid, name: '  A ' });
    expect(r.ok).toBe(false);
    expect(r.errors.name).toBeDefined();
  });

  it('rejects an invalid email', () => {
    const r = validateContact({ ...valid, email: 'ada@example' });
    expect(r.ok).toBe(false);
    expect(r.errors.email).toBeDefined();
  });

  it('rejects a message under 10 characters', () => {
    const r = validateContact({ ...valid, message: 'short' });
    expect(r.errors.message).toBeDefined();
  });

  it('rejects a message over 2000 characters', () => {
    const r = validateContact({ ...valid, message: 'x'.repeat(2001) });
    expect(r.errors.message).toBeDefined();
  });

  it('flags a filled honeypot as spam without reporting field errors', () => {
    const r = validateContact({ ...valid, honeypot: 'bot' });
    expect(r).toEqual({ ok: false, spam: true, errors: {} });
  });

  it('treats a whitespace-only honeypot as empty', () => {
    expect(validateContact({ ...valid, honeypot: '   ' }).ok).toBe(true);
  });
});
