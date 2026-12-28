import { Injectable, NestMiddleware } from '@nestjs/common';
import type { NextFunction, Request, Response } from 'express';
import { AppLogger } from '../logging/app-logger.js';
import { requestContextStorage } from './request-context.js';
import { createCorrelationId, parseSessionId } from './uuid.js';

@Injectable()
export class CorrelationMiddleware implements NestMiddleware {
  constructor(private readonly logger: AppLogger) {}

  use(req: Request, res: Response, next: NextFunction): void {
    const correlationId = createCorrelationId(req.header('X-Correlation-Id'));
    const sessionId = parseSessionId(req.header('X-Session-Id'));

    res.setHeader('X-Correlation-Id', correlationId);

    const store = sessionId
      ? { correlationId, sessionId }
      : { correlationId };

    requestContextStorage.run(store, () => {
      const firstLogMessage = sessionId
        ? `Sessão ${sessionId} associada`
        : 'Requisição recebida';

      this.logger.info('CorrelationMiddleware', 'use', firstLogMessage);
      next();
    });
  }
}