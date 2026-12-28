export function normalizePhone(input: string): string | null {
  const digits = input.replace(/\D/g, '');
  if (digits.length === 0) {
    return null;
  }

  if (digits.length === 11) {
    return `+55${digits}`;
  }

  if (digits.length === 13 && digits.startsWith('55')) {
    return `+${digits}`;
  }

  if (input.startsWith('+') && digits.length >= 10) {
    return `+${digits}`;
  }

  return null;
}