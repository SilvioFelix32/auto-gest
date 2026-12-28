import { describe, expect, it, vi } from 'vitest';
import type { NextFunction, Request, Response } from 'express';
import { AppLogger } from '../logging/app-logger.js';
import { getRequestContext } from './request-context.js';
import { CorrelationMiddleware } from './correlation.middleware.js';
import { isValidUuid } from './uuid.js';

const SAMPLE_CORRELATION_ID = '3f1c2a40-7b6e-4d1a-9c2e-0a6b5d4e8f10';

const SAMPLE_SESSION_ID = 'a1b2c3d4-e5f6-4789-a012-3456789abcde';

function createMocks(
  correlationHeader?: string,
  sessionHeader?: string,
): {
  req: Request;
  res: Response;
  next: NextFunction;
} {
  const headers: Record<string, string | undefined> = {
    'X-Correlation-Id': correlationHeader,
    'X-Session-Id': sessionHeader,
  };

  const req = {
    header: (name: string) => headers[name],
  } as unknown as Request;

  const responseHeaders: Record<string, string> = {};
  const res = {
    setHeader: (name: string, value: string) => {
      responseHeaders[name] = value;
    },
    getResponseHeader: (name: string) => responseHeaders[name],
  } as unknown as Response & {
    getResponseHeader: (name: string) => string | undefined;
  };

  const next = vi.fn() as unknown as NextFunction;

  return { req, res, next };
}

describe('CorrelationMiddleware', () => {
  it('preserves a valid X-Correlation-Id header', () => {
    const logger = new AppLogger();
    const logSpy = vi.spyOn(console, 'log').mockImplementation(() => undefined);
    const middleware = new CorrelationMiddleware(logger);
    const { req, res, next } = createMocks(SAMPLE_CORRELATION_ID);

    let contextCorrelationId: string | undefined;
    (next as ReturnType<typeof vi.fn>).mockImplementation(() => {
      contextCorrelationId = getRequestContext()?.correlationId;
    });

    middleware.use(req, res, next);

    expect(contextCorrelationId).toBe(SAMPLE_CORRELATION_ID);
    expect(
      (res as Response & { getResponseHeader: (n: string) => string }).getResponseHeader(
        'X-Correlation-Id',
      ),
    ).toBe(SAMPLE_CORRELATION_ID);
    expect(logSpy).toHaveBeenCalled();
    logSpy.mockRestore();
  });

  it('generates a UUID when X-Correlation-Id is absent', () => {
    const logger = new AppLogger();
    vi.spyOn(console, 'log').mockImplementation(() => undefined);
    const middleware = new CorrelationMiddleware(logger);
    const { req, res, next } = createMocks();

    let contextCorrelationId: string | undefined;
    (next as ReturnType<typeof vi.fn>).mockImplementation(() => {
      contextCorrelationId = getRequestContext()?.correlationId;
    });

    middleware.use(req, res, next);

    expect(contextCorrelationId).toBeDefined();
    expect(isValidUuid(contextCorrelationId)).toBe(true);
    expect(contextCorrelationId).not.toBe(SAMPLE_CORRELATION_ID);
  });

  it('mentions session id in the first log when X-Session-Id is valid', () => {
    const logger = new AppLogger();
    const logSpy = vi.spyOn(console, 'log').mockImplementation(() => undefined);
    const middleware = new CorrelationMiddleware(logger);
    const { req, res, next } = createMocks(
      SAMPLE_CORRELATION_ID,
      SAMPLE_SESSION_ID,
    );

    middleware.use(req, res, next);

    expect(logSpy).toHaveBeenCalledWith(
      `[correlationId=${SAMPLE_CORRELATION_ID}] CorrelationMiddleware.use() - Sessão ${SAMPLE_SESSION_ID} associada`,
    );
    logSpy.mockRestore();
  });
});