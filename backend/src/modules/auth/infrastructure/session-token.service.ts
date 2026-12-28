import { createHash, randomUUID } from 'node:crypto';
import { Injectable } from '@nestjs/common';
import { AppEnvironment } from '../../../config/app-environment.js';
import { SessionTokenPort } from '../application/ports/session-token.port.js';

@Injectable()
export class SessionTokenService extends SessionTokenPort {
  constructor(private readonly environment: AppEnvironment) {
    super();
  }

  issueNewFamily(_userId: string) {
    return Promise.resolve({
      sessionId: randomUUID(),
      rawRefreshToken: this.generateRawToken(),
    });
  }

  issueRotatedToken(_familyId: string) {
    return Promise.resolve({
      rawRefreshToken: this.generateRawToken(),
    });
  }

  hashRefreshToken(rawToken: string): string {
    return createHash('sha256').update(rawToken).digest('hex');
  }

  refreshExpiresAt(): Date {
    return new Date(Date.now() + this.environment.refreshTtlSeconds * 1000);
  }

  private generateRawToken(): string {
    return createHash('sha256')
      .update(randomUUID())
      .update(String(Date.now()))
      .digest('base64url');
  }
}