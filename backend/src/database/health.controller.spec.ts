import { HttpStatus } from '@nestjs/common';
import { describe, expect, it, vi } from 'vitest';
import type { Response } from 'express';
import { AppLogger } from '../common/logging/app-logger.js';
import { DatabaseService } from './database.service.js';
import { HealthController } from './health.controller.js';

function createResponseMock(): Response & {
  statusCode: number;
  body: unknown;
} {
  const state = { statusCode: 0, body: undefined as unknown };
  return {
    status(code: number) {
      state.statusCode = code;
      return this;
    },
    json(payload: unknown) {
      state.body = payload;
      return this;
    },
    get statusCode() {
      return state.statusCode;
    },
    get body() {
      return state.body;
    },
  } as unknown as Response & { statusCode: number; body: unknown };
}

describe('HealthController', () => {
  it('returns 200 when the database responds', async () => {
    const database = {
      ping: vi.fn().mockResolvedValue(undefined),
    } as unknown as DatabaseService;
    const logger = new AppLogger();
    const logSpy = vi.spyOn(console, 'log').mockImplementation(() => undefined);
    const controller = new HealthController(database, logger);
    const response = createResponseMock();

    await controller.health(response);

    expect(database.ping).toHaveBeenCalledTimes(1);
    expect(response.statusCode).toBe(HttpStatus.OK);
    expect(response.body).toEqual({ status: 'ok' });
    logSpy.mockRestore();
  });

  it('returns 503 when the database is unavailable', async () => {
    const database = {
      ping: vi.fn().mockRejectedValue(new Error('connection refused')),
    } as unknown as DatabaseService;
    const logger = new AppLogger();
    vi.spyOn(console, 'error').mockImplementation(() => undefined);
    const controller = new HealthController(database, logger);
    const response = createResponseMock();

    await controller.health(response);

    expect(response.statusCode).toBe(HttpStatus.SERVICE_UNAVAILABLE);
    expect(response.body).toEqual({ status: 'unavailable' });
  });
});