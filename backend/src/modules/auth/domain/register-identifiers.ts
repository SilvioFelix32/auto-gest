import { normalizeEmail } from './normalize-email.js';
import { normalizePhone } from './normalize-phone.js';

export type RegisterIdentifiers = {
  email: string | null;
  phone: string | null;
};

export function parseRegisterIdentifiers(input: {
  email?: string;
  phone?: string;
}): RegisterIdentifiers {
  const email =
    input.email !== undefined && input.email.trim().length > 0
      ? normalizeEmail(input.email)
      : null;
  const phone =
    input.phone !== undefined && input.phone.trim().length > 0
      ? normalizePhone(input.phone)
      : null;

  if (!email && !phone) {
    throw new Error('IDENTIFIER_REQUIRED');
  }

  if (input.email && !email) {
    throw new Error('EMAIL_INVALID');
  }

  if (input.phone && !phone) {
    throw new Error('PHONE_INVALID');
  }

  return { email, phone };
}