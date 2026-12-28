import { describe, expect, it } from 'vitest';
import { normalizePhone } from './normalize-phone.js';

describe('normalizePhone', () => {
  it('normalizes an 11-digit Brazilian mobile number', () => {
    expect(normalizePhone('(11) 98765-4321')).toBe('+5511987654321');
  });

  it('rejects values that cannot become E.164', () => {
    expect(normalizePhone('123')).toBeNull();
  });
});