import { Injectable } from '@nestjs/common';
import type { CookieOptions, Response } from 'express';
import { AppEnvironment } from '../../../config/app-environment.js';
import { REFRESH_COOKIE_NAME } from '../auth.constants.js';

@Injectable()
export class RefreshCookieService {
  constructor(private readonly environment: AppEnvironment) {}

  setRefreshCookie(response: Response, rawRefreshToken: string): void {
    response.cookie(REFRESH_COOKIE_NAME, rawRefreshToken, this.cookieOptions());
  }

  clearRefreshCookie(response: Response): void {
    response.clearCookie(REFRESH_COOKIE_NAME, this.cookieOptions());
  }

  private cookieOptions(): CookieOptions {
    if (this.environment.isProduction) {
      return {
        httpOnly: true,
        secure: true,
        sameSite: 'none',
        path: '/auth',
        maxAge: this.environment.refreshTtlSeconds * 1000,
      };
    }

    return {
      httpOnly: true,
      secure: false,
      sameSite: 'lax',
      path: '/auth',
      maxAge: this.environment.refreshTtlSeconds * 1000,
    };
  }
}