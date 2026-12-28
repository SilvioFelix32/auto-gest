import { Injectable, UnauthorizedException } from '@nestjs/common';
import { AppLogger } from '../../../common/logging/app-logger.js';
import { INVALID_CREDENTIALS_MESSAGE } from '../auth.constants.js';
import { RefreshTokenRepositoryPort } from './ports/refresh-token.repository.port.js';
import { SessionTokenPort } from './ports/session-token.port.js';

@Injectable()
export class LogoutUserUseCase {
  constructor(
    private readonly refreshTokens: RefreshTokenRepositoryPort,
    private readonly sessionTokens: SessionTokenPort,
    private readonly logger: AppLogger,
  ) {}

  async execute(rawRefreshToken: string | undefined): Promise<void> {
    if (!rawRefreshToken) {
      throw new UnauthorizedException(INVALID_CREDENTIALS_MESSAGE);
    }

    const tokenHash = this.sessionTokens.hashRefreshToken(rawRefreshToken);
    const stored = await this.refreshTokens.findByTokenHash(tokenHash);

    if (!stored || stored.revokedAt) {
      return;
    }

    await this.refreshTokens.revokeToken(stored.id);
    this.logger.info('LogoutUserUseCase', 'execute', 'Logout concluído');
  }
}