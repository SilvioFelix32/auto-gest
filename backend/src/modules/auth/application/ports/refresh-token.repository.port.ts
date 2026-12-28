export type RefreshTokenRecord = {
  id: string;
  userId: string;
  tokenHash: string;
  familyId: string;
  expiresAt: Date;
  revokedAt: Date | null;
  replacedById: string | null;
};

export type CreateRefreshTokenInput = {
  userId: string;
  tokenHash: string;
  familyId: string;
  expiresAt: Date;
};

export abstract class RefreshTokenRepositoryPort {
  abstract create(input: CreateRefreshTokenInput): Promise<RefreshTokenRecord>;
  abstract findByTokenHash(tokenHash: string): Promise<RefreshTokenRecord | null>;
  abstract markReplaced(id: string, replacedById: string): Promise<void>;
  abstract revokeToken(id: string): Promise<void>;
  abstract revokeFamily(familyId: string): Promise<void>;
}