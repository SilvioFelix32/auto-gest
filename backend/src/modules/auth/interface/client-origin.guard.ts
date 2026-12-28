import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import type { Request } from 'express';
import {
  CLIENT_ORIGIN_HEADER,
  CLIENT_ORIGIN_WEB,
  INVALID_CREDENTIALS_MESSAGE,
} from '../auth.constants.js';

@Injectable()
export class ClientOriginGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest<Request>();
    const value = request.header(CLIENT_ORIGIN_HEADER)?.trim().toLowerCase();

    if (value !== CLIENT_ORIGIN_WEB) {
      throw new UnauthorizedException(INVALID_CREDENTIALS_MESSAGE);
    }

    return true;
  }
}