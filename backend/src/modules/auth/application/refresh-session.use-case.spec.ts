import { UnauthorizedException } from '@nestjs/common';
import { describe, expect, it, vi } from 'vitest';
import { AppLogger } from '../../../common/logging/app-logger.js';
import { RefreshSessionUseCase } from './refresh-session.use-case.js';
import type { AccessTokenPort } from './ports/access-token.port.js';
import type { RefreshTokenRepositoryPort } from './ports/refresh-token.repository.port.js';
import type { SessionTokenPort } from './ports/session-token.port.js';

describe('RefreshSessionUseCase', () => {
  const logger = new AppLogger();

  it('revokes the family when a replaced refresh token is reused', async () => {
    const refreshTokens: RefreshTokenRepositoryPort = {
      findByTokenHash: vi.fn().mockResolvedValue({
        id: 'old',
        userId: 'user-1',
        tokenHash: 'hash',
        familyId: 'family-1',
        expiresAt: new Date(Date.now() + 60_000),
        revokedAt: null,
        replacedById: 'new',
      }),
      revokeFamily: vi.fn().mockResolvedValue(undefined),
      create: vi.fn(),
      markReplaced: vi.fn(),
      revokeToken: vi.fn(),
    };

    const accessTokens: AccessTokenPort = {
      sign: vi.fn(),
      verify: vi.fn(),
    };

    const sessionTokens: SessionTokenPort = {
      issueNewFamily: vi.fn(),
      issueRotatedToken: vi.fn(),
      hashRefreshToken: vi.fn().mockReturnValue('hash'),
      refreshExpiresAt: vi.fn(),
    };

    const useCase = new RefreshSessionUseCase(
      refreshTokens,
      accessTokens,
      sessionTokens,
      logger,
    );

    await expect(useCase.execute('raw-token')).rejects.toBeInstanceOf(
      UnauthorizedException,
    );
    expect(refreshTokens.revokeFamily).toHaveBeenCalledWith('family-1');
  });
});