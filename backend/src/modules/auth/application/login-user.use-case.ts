import {
  Injectable,
  UnauthorizedException,
  UnprocessableEntityException,
} from '@nestjs/common';
import { AppLogger } from '../../../common/logging/app-logger.js';
import { INVALID_CREDENTIALS_MESSAGE } from '../auth.constants.js';
import { normalizeEmail } from '../domain/normalize-email.js';
import { normalizePhone } from '../domain/normalize-phone.js';
import { assertPasswordMeetsPolicy } from '../domain/password-policy.js';
import { AuthSessionService } from './auth-session.service.js';
import { PasswordHasherPort } from './ports/password-hasher.port.js';
import { UserRepositoryPort } from './ports/user.repository.port.js';

export type LoginUserInput = {
  identifier: string;
  password: string;
};

@Injectable()
export class LoginUserUseCase {
  constructor(
    private readonly users: UserRepositoryPort,
    private readonly passwordHasher: PasswordHasherPort,
    private readonly authSessions: AuthSessionService,
    private readonly logger: AppLogger,
  ) {}

  async execute(input: LoginUserInput) {
    if (!input.identifier?.trim() || !input.password) {
      throw new UnprocessableEntityException('Informe identificador e senha');
    }

    try {
      assertPasswordMeetsPolicy(input.password);
    } catch {
      throw new UnauthorizedException(INVALID_CREDENTIALS_MESSAGE);
    }

    const user = await this.resolveUser(input.identifier.trim());
    const passwordValid = user
      ? await this.passwordHasher.verify(input.password, user.passwordHash)
      : await this.passwordHasher.verifyDummy(input.password);

    if (!user || !passwordValid) {
      this.logger.warn('LoginUserUseCase', 'execute', 'Login recusado');
      throw new UnauthorizedException(INVALID_CREDENTIALS_MESSAGE);
    }

    const session = await this.authSessions.startSession(user.id);
    this.logger.info('LoginUserUseCase', 'execute', 'Login concluído');

    return {
      accessToken: session.accessToken,
      sessionId: session.sessionId,
      rawRefreshToken: session.rawRefreshToken,
    };
  }

  private async resolveUser(identifier: string) {
    const email = normalizeEmail(identifier);
    if (email) {
      return this.users.findByEmail(email);
    }

    const phone = normalizePhone(identifier);
    if (phone) {
      return this.users.findByPhone(phone);
    }

    return null;
  }
}