import { Injectable } from '@nestjs/common';
import { AppLogger } from '../../../common/logging/app-logger.js';
import { AccessTokenPort } from './ports/access-token.port.js';
import { RefreshTokenRepositoryPort } from './ports/refresh-token.repository.port.js';
import { SessionTokenPort } from './ports/session-token.port.js';

export type AuthSessionResult = {
  accessToken: string;
  sessionId: string;
  rawRefreshToken: string;
};

@Injectable()
export class AuthSessionService {
  constructor(
    private readonly accessTokens: AccessTokenPort,
    private readonly sessionTokens: SessionTokenPort,
    private readonly refreshTokens: RefreshTokenRepositoryPort,
    private readonly logger: AppLogger,
  ) {}

  async startSession(userId: string): Promise<AuthSessionResult> {
    const session = await this.sessionTokens.issueNewFamily(userId);
    const accessToken = await this.accessTokens.sign(userId);
    await this.refreshTokens.create({
      userId,
      familyId: session.sessionId,
      tokenHash: this.sessionTokens.hashRefreshToken(session.rawRefreshToken),
      expiresAt: this.sessionTokens.refreshExpiresAt(),
    });

    this.logger.info('AuthSessionService', 'startSession', 'Sessão iniciada');

    return {
      accessToken,
      sessionId: session.sessionId,
      rawRefreshToken: session.rawRefreshToken,
    };
  }
}