import { Module } from '@nestjs/common';
import { APP_GUARD } from '@nestjs/core';
import { JwtModule } from '@nestjs/jwt';
import { ThrottlerGuard, ThrottlerModule } from '@nestjs/throttler';
import { AppEnvironment } from '../../config/app-environment.js';
import { AuthSessionService } from './application/auth-session.service.js';
import { GetCurrentUserUseCase } from './application/get-current-user.use-case.js';
import { LoginUserUseCase } from './application/login-user.use-case.js';
import { LogoutUserUseCase } from './application/logout-user.use-case.js';
import { AccessTokenPort } from './application/ports/access-token.port.js';
import { PasswordHasherPort } from './application/ports/password-hasher.port.js';
import { RefreshTokenRepositoryPort } from './application/ports/refresh-token.repository.port.js';
import { SessionTokenPort } from './application/ports/session-token.port.js';
import { UserRepositoryPort } from './application/ports/user.repository.port.js';
import { RefreshSessionUseCase } from './application/refresh-session.use-case.js';
import { RegisterUserUseCase } from './application/register-user.use-case.js';
import { Argon2PasswordHasher } from './infrastructure/argon2-password-hasher.js';
import { JwtAccessTokenService } from './infrastructure/jwt-access-token.service.js';
import { PrismaRefreshTokenRepository } from './infrastructure/prisma-refresh-token.repository.js';
import { PrismaUserRepository } from './infrastructure/prisma-user.repository.js';
import { RefreshCookieService } from './infrastructure/refresh-cookie.service.js';
import { SessionTokenService } from './infrastructure/session-token.service.js';
import { AuthController } from './interface/auth.controller.js';
import { ClientOriginGuard } from './interface/client-origin.guard.js';
import { JwtAuthGuard } from './interface/jwt-auth.guard.js';

@Module({
  imports: [
    ThrottlerModule.forRoot([{ ttl: 60_000, limit: 120 }]),
    JwtModule.registerAsync({
      inject: [AppEnvironment],
      useFactory: (environment: AppEnvironment) => ({
        secret: environment.jwtAccessSecret,
      }),
    }),
  ],
  controllers: [AuthController],
  providers: [
    AuthSessionService,
    RegisterUserUseCase,
    LoginUserUseCase,
    RefreshSessionUseCase,
    LogoutUserUseCase,
    GetCurrentUserUseCase,
    RefreshCookieService,
    ClientOriginGuard,
    Argon2PasswordHasher,
    JwtAccessTokenService,
    SessionTokenService,
  {
      provide: UserRepositoryPort,
      useClass: PrismaUserRepository,
    },
    {
      provide: RefreshTokenRepositoryPort,
      useClass: PrismaRefreshTokenRepository,
    },
    {
      provide: PasswordHasherPort,
      useExisting: Argon2PasswordHasher,
    },
    {
      provide: AccessTokenPort,
      useExisting: JwtAccessTokenService,
    },
    {
      provide: SessionTokenPort,
      useExisting: SessionTokenService,
    },
    {
      provide: APP_GUARD,
      useClass: JwtAuthGuard,
    },
    {
      provide: APP_GUARD,
      useClass: ThrottlerGuard,
    },
  ],
  exports: [JwtAccessTokenService],
})
export class AuthModule {}