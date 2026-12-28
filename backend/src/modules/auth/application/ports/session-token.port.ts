export type IssuedRefreshSession = {
  rawRefreshToken: string;
  sessionId: string;
};

export abstract class SessionTokenPort {
  abstract issueNewFamily(userId: string): Promise<IssuedRefreshSession>;
  abstract issueRotatedToken(familyId: string): Promise<{ rawRefreshToken: string }>;
  abstract hashRefreshToken(rawToken: string): string;
  abstract refreshExpiresAt(): Date;
}