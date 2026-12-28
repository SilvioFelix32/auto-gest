import {
  Injectable,
  OnModuleDestroy,
  OnModuleInit,
} from '@nestjs/common';
import pg from 'pg';
import { AppEnvironment } from '../config/app-environment.js';
import { AppLogger } from '../common/logging/app-logger.js';

const STARTUP_RETRY_LIMIT = 10;
const STARTUP_RETRY_DELAY_MS = 2_000;
const HEALTH_QUERY_TIMEOUT_MS = 2_000;

@Injectable()
export class DatabaseService implements OnModuleInit, OnModuleDestroy {
  private pool: pg.Pool | undefined;

  constructor(
    private readonly environment: AppEnvironment,
    private readonly logger: AppLogger,
  ) {}

  async onModuleInit(): Promise<void> {
    if (!this.environment.databaseUrl) {
      this.logger.warn(
        'DatabaseService',
        'onModuleInit',
        'DATABASE_URL ausente; health retornará indisponível',
      );
      return;
    }

    this.pool = new pg.Pool({
      connectionString: this.environment.databaseUrl,
      max: 5,
    });

    this.pool.on('error', () => {
      this.logger.error(
        'DatabaseService',
        'onPoolError',
        'Erro inesperado no pool PostgreSQL',
      );
    });

    for (let attempt = 1; attempt <= STARTUP_RETRY_LIMIT; attempt += 1) {
      try {
        await this.ping();
        this.logger.info(
          'DatabaseService',
          'onModuleInit',
          'PostgreSQL acessível na subida',
        );
        return;
      } catch {
        if (attempt === STARTUP_RETRY_LIMIT) {
          this.logger.error(
            'DatabaseService',
            'onModuleInit',
            'PostgreSQL indisponível após tentativas na subida',
          );
          return;
        }

        await this.delay(STARTUP_RETRY_DELAY_MS);
      }
    }
  }

  async onModuleDestroy(): Promise<void> {
    await this.pool?.end();
  }

  async ping(): Promise<void> {
    if (!this.pool) {
      throw new Error('database pool not initialized');
    }

    let timer: NodeJS.Timeout | undefined;
    try {
      await Promise.race([
        this.pool.query('SELECT 1'),
        new Promise<never>((_, reject) => {
          timer = setTimeout(() => {
            reject(new Error('database ping timed out'));
          }, HEALTH_QUERY_TIMEOUT_MS);
        }),
      ]);
    } finally {
      if (timer !== undefined) {
        clearTimeout(timer);
      }
    }
  }

  private delay(milliseconds: number): Promise<void> {
    return new Promise((resolve) => {
      setTimeout(resolve, milliseconds);
    });
  }
}