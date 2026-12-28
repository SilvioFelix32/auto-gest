import { Controller, Get, HttpStatus, Res } from '@nestjs/common';
import type { Response } from 'express';
import { AppLogger } from '../common/logging/app-logger.js';
import { Public } from '../modules/auth/interface/public.decorator.js';
import { DatabaseService } from './database.service.js';

@Controller()
export class HealthController {
  constructor(
    private readonly database: DatabaseService,
    private readonly logger: AppLogger,
  ) {}

  @Public()
  @Get('health')
  async health(@Res() response: Response): Promise<void> {
    try {
      await this.database.ping();
      this.logger.info(
        'HealthController',
        'health',
        'PostgreSQL respondeu ao health check',
      );
      response.status(HttpStatus.OK).json({ status: 'ok' });
    } catch {
      this.logger.error(
        'HealthController',
        'health',
        'PostgreSQL indisponível no health check',
      );
      response.status(HttpStatus.SERVICE_UNAVAILABLE).json({
        status: 'unavailable',
      });
    }
  }
}