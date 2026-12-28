import { randomUUID } from 'node:crypto';

const UUID_PATTERN =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

export function isValidUuid(value: string | undefined): value is string {
  if (value === undefined) {
    return false;
  }
  const trimmed = value.trim();
  return trimmed.length > 0 && UUID_PATTERN.test(trimmed);
}

export function createCorrelationId(headerValue: string | undefined): string {
  if (isValidUuid(headerValue)) {
    return headerValue.trim();
  }
  return randomUUID();
}

export function parseSessionId(headerValue: string | undefined): string | undefined {
  if (!isValidUuid(headerValue)) {
    return undefined;
  }
  return headerValue.trim();
}

export function newUuid(): string {
  return randomUUID();
}