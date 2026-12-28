export function normalizeEmail(input: string): string | null {
  const trimmed = input.trim().toLowerCase();
  if (!trimmed.includes('@')) {
    return null;
  }

  return trimmed;
}