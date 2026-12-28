import {
  ConflictException,
  Injectable,
  UnprocessableEntityException,
} from '@nestjs/common';
import { AppLogger } from '../../../common/logging/app-logger.js';
import { parseRegisterIdentifiers } from '../domain/register-identifiers.js';
import { assertPasswordMeetsPolicy } from '../domain/password-policy.js';
import { AuthSessionService } from './auth-session.service.js';
import { PasswordHasherPort } from './ports/password-hasher.port.js';
import { UserRepositoryPort } from './ports/user.repository.port.js';

export type RegisterUserInput = {
  email?: string;
  phone?: string;
  password: string;
};

@Injectable()
export class RegisterUserUseCase {
  constructor(
    private readonly users: UserRepositoryPort,
    private readonly passwordHasher: PasswordHasherPort,
    private readonly authSessions: AuthSessionService,
    private readonly logger: AppLogger,
  ) {}

  async execute(input: RegisterUserInput) {
    let identifiers;
    try {
      identifiers = parseRegisterIdentifiers(input);
      assertPasswordMeetsPolicy(input.password);
    } catch (error) {
      throw new UnprocessableEntityException(this.mapValidationError(error));
    }

    if (identifiers.email) {
      const existingEmail = await this.users.findByEmail(identifiers.email);
      if (existingEmail) {
        throw new ConflictException('E-mail já cadastrado');
      }
    }

    if (identifiers.phone) {
      const existingPhone = await this.users.findByPhone(identifiers.phone);
      if (existingPhone) {
        throw new ConflictException('Telefone já cadastrado');
      }
    }

    const passwordHash = await this.passwordHasher.hash(input.password);
    const user = await this.users.create({
      email: identifiers.email,
      phone: identifiers.phone,
      passwordHash,
    });

    const session = await this.authSessions.startSession(user.id);
    this.logger.info('RegisterUserUseCase', 'execute', 'Usuário cadastrado');

    return {
      accessToken: session.accessToken,
      sessionId: session.sessionId,
      rawRefreshToken: session.rawRefreshToken,
    };
  }

  private mapValidationError(error: unknown): string {
    if (!(error instanceof Error)) {
      return 'Dados inválidos';
    }

    switch (error.message) {
      case 'IDENTIFIER_REQUIRED':
        return 'Informe e-mail ou telefone';
      case 'EMAIL_INVALID':
        return 'E-mail inválido';
      case 'PHONE_INVALID':
        return 'Telefone inválido';
      case 'PASSWORD_TOO_SHORT':
        return 'Senha deve ter pelo menos 8 caracteres';
      default:
        return 'Dados inválidos';
    }
  }
}