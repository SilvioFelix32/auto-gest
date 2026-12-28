import { describe, expect, it } from 'vitest';
import { assertSeedAllowed } from './seed-policy.js';

describe('assertSeedAllowed', () => {
  it('allows non-production environments', () => {
    expect(() => assertSeedAllowed('development')).not.toThrow();
    expect(() => assertSeedAllowed(undefined)).not.toThrow();
  });

  it('refuses production', () => {
    expect(() => assertSeedAllowed('production')).toThrow(
      'Seed is not allowed when NODE_ENV=production',
    );
  });
});