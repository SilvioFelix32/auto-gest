import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { AppEnvironment } from '../../../config/app-environment.js';
import {
  AccessTokenPayload,
  AccessTokenPort,
} from '../application/ports/access-token.port.js';

@Injectable()
export class JwtAccessTokenService extends AccessTokenPort {
  constructor(
    private readonly jwt: JwtService,
    private readonly environment: AppEnvironment,
  ) {
    super();
  }

  sign(userId: string): Promise<string> {
    return this.jwt.signAsync(
      { sub: userId },
      { expiresIn: this.environment.jwtAccessTtlSeconds },
    );
  }

  async verify(token: string): Promise<AccessTokenPayload> {
    try {
      const payload = await this.jwt.verifyAsync<{ sub?: string }>(token);
      if (!payload.sub) {
        throw new UnauthorizedException('Credenciais inválidas');
      }

      return { sub: payload.sub };
    } catch {
      throw new UnauthorizedException('Credenciais inválidas');
    }
  }
}