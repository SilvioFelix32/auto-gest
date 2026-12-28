import {
  Body,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Post,
  Req,
  Res,
  UseGuards,
} from '@nestjs/common';
import { Throttle } from '@nestjs/throttler';
import type { Request, Response } from 'express';
import { REFRESH_COOKIE_NAME } from '../auth.constants.js';
import { GetCurrentUserUseCase } from '../application/get-current-user.use-case.js';
import { LoginUserUseCase } from '../application/login-user.use-case.js';
import { LogoutUserUseCase } from '../application/logout-user.use-case.js';
import { RefreshSessionUseCase } from '../application/refresh-session.use-case.js';
import { RegisterUserUseCase } from '../application/register-user.use-case.js';
import { RefreshCookieService } from '../infrastructure/refresh-cookie.service.js';
import { ClientOriginGuard } from './client-origin.guard.js';
import { CurrentUser } from './current-user.decorator.js';
import { Public } from './public.decorator.js';

type AuthTokensResponse = {
  accessToken: string;
  sessionId: string;
};

@Controller('auth')
@Throttle({ default: { limit: 20, ttl: 60_000 } })
export class AuthController {
  constructor(
    private readonly registerUser: RegisterUserUseCase,
    private readonly loginUser: LoginUserUseCase,
    private readonly refreshSession: RefreshSessionUseCase,
    private readonly logoutUser: LogoutUserUseCase,
    private readonly getCurrentUser: GetCurrentUserUseCase,
    private readonly refreshCookies: RefreshCookieService,
  ) {}

  @Public()
  @Post('register')
  @HttpCode(HttpStatus.CREATED)
  async register(
    @Body()
    body: { email?: string; phone?: string; password: string },
    @Res({ passthrough: true }) response: Response,
  ): Promise<AuthTokensResponse> {
    const result = await this.registerUser.execute(body);
    this.refreshCookies.setRefreshCookie(response, result.rawRefreshToken);

    return {
      accessToken: result.accessToken,
      sessionId: result.sessionId,
    };
  }

  @Public()
  @Post('login')
  @HttpCode(HttpStatus.OK)
  async login(
    @Body() body: { identifier: string; password: string },
    @Res({ passthrough: true }) response: Response,
  ): Promise<AuthTokensResponse> {
    const result = await this.loginUser.execute(body);
    this.refreshCookies.setRefreshCookie(response, result.rawRefreshToken);

    return {
      accessToken: result.accessToken,
      sessionId: result.sessionId,
    };
  }

  @Public()
  @UseGuards(ClientOriginGuard)
  @Post('refresh')
  @HttpCode(HttpStatus.OK)
  async refresh(
    @Req() request: Request,
    @Res({ passthrough: true }) response: Response,
  ): Promise<AuthTokensResponse> {
    const result = await this.refreshSession.execute(
      request.cookies?.[REFRESH_COOKIE_NAME],
    );
    this.refreshCookies.setRefreshCookie(response, result.rawRefreshToken);

    return {
      accessToken: result.accessToken,
      sessionId: result.sessionId,
    };
  }

  @Public()
  @UseGuards(ClientOriginGuard)
  @Post('logout')
  @HttpCode(HttpStatus.NO_CONTENT)
  async logout(
    @Req() request: Request,
    @Res({ passthrough: true }) response: Response,
  ): Promise<void> {
    await this.logoutUser.execute(request.cookies?.[REFRESH_COOKIE_NAME]);
    this.refreshCookies.clearRefreshCookie(response);
  }

  @Get('me')
  async me(@CurrentUser() user: { userId: string }) {
    return this.getCurrentUser.execute(user.userId);
  }
}