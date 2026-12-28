import { Injectable, UnauthorizedException } from '@nestjs/common';
import { AppLogger } from '../../../common/logging/app-logger.js';
import { INVALID_CREDENTIALS_MESSAGE } from '../auth.constants.js';
import { AccessTokenPort } from './ports/access-token.port.js';
import { RefreshTokenRepositoryPort } from './ports/refresh-token.repository.port.js';
import { SessionTokenPort } from './ports/session-token.port.js';

@Injectable()
export class RefreshSessionUseCase {
  constructor(
    private readonly refreshTokens: RefreshTokenRepositoryPort,
    private readonly accessTokens: AccessTokenPort,
    private readonly sessionTokens: SessionTokenPort,
    private readonly logger: AppLogger,
  ) {}

  async execute(rawRefreshToken: string | undefined) {
    if (!rawRefreshToken) {
      throw new UnauthorizedException(INVALID_CREDENTIALS_MESSAGE);
    }

    const tokenHash = this.sessionTokens.hashRefreshToken(rawRefreshToken);
    const stored = await this.refreshTokens.findByTokenHash(tokenHash);

    if (!stored) {
      throw new UnauthorizedException(INVALID_CREDENTIALS_MESSAGE);
    }

    if (stored.replacedById) {
      await this.refreshTokens.revokeFamily(stored.familyId);
      this.logger.warn(
        'RefreshSessionUseCase',
        'execute',
        'Refresh reutilizado; família revogada',
      );
      throw new UnauthorizedException(INVALID_CREDENTIALS_MESSAGE);
    }

    if (stored.revokedAt || stored.expiresAt.getTime() <= Date.now()) {
      throw new UnauthorizedException(INVALID_CREDENTIALS_MESSAGE);
    }

    const rotated = await this.sessionTokens.issueRotatedToken(stored.familyId);
    const created = await this.refreshTokens.create({
      userId: stored.userId,
      familyId: stored.familyId,
      tokenHash: this.sessionTokens.hashRefreshToken(rotated.rawRefreshToken),
      expiresAt: this.sessionTokens.refreshExpiresAt(),
    });
    await this.refreshTokens.markReplaced(stored.id, created.id);

    const accessToken = await this.accessTokens.sign(stored.userId);
    this.logger.info('RefreshSessionUseCase', 'execute', 'Refresh rotacionado');

    return {
      accessToken,
      sessionId: stored.familyId,
      rawRefreshToken: rotated.rawRefreshToken,
    };
  }
}