export function assertSeedAllowed(nodeEnv: string | undefined): void {
  if (nodeEnv === 'production') {
    throw new Error('Seed is not allowed when NODE_ENV=production');
  }
}