export const MIN_PASSWORD_LENGTH = 8;

export function assertPasswordMeetsPolicy(password: string): void {
  if (password.length < MIN_PASSWORD_LENGTH) {
    throw new Error('PASSWORD_TOO_SHORT');
  }
}