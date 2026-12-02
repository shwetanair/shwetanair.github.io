export interface ContactInput {
  name: string;
  email: string;
  message: string;
  /** Hidden honeypot field. Real visitors leave it empty. */
  honeypot?: string;
}

export interface ContactResult {
  ok: boolean;
  spam: boolean;
  errors: Partial<Record<'name' | 'email' | 'message', string>>;
}

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateContact(input: ContactInput): ContactResult {
  const errors: ContactResult['errors'] = {};
  const name = input.name.trim();
  const email = input.email.trim();
  const message = input.message.trim();

  if (name.length < 2) errors.name = 'Enter your name.';
  if (!EMAIL.test(email)) errors.email = 'Enter a valid email address.';
  if (message.length < 10) errors.message = 'Write a message of at least 10 characters.';
  else if (message.length > 2000) errors.message = 'Keep the message under 2,000 characters.';

  const spam = Boolean(input.honeypot?.trim());
  return { ok: Object.keys(errors).length === 0 && !spam, spam, errors };
}
