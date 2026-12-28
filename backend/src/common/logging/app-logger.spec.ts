import { afterEach, describe, expect, it, vi } from 'vitest';
import { requestContextStorage } from '../correlation/request-context.js';
import { AppLogger } from './app-logger.js';

const SAMPLE_CORRELATION_ID = '3f1c2a40-7b6e-4d1a-9c2e-0a6b5d4e8f10';

describe('AppLogger', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('formats info lines with correlation id prefix', () => {
    const logger = new AppLogger();
    const logSpy = vi.spyOn(console, 'log').mockImplementation(() => undefined);

    requestContextStorage.run({ correlationId: SAMPLE_CORRELATION_ID }, () => {
      logger.info('RegisterFuel', 'execute', 'Abastecimento gravado');
    });

    expect(logSpy).toHaveBeenCalledWith(
      `[correlationId=${SAMPLE_CORRELATION_ID}] RegisterFuel.execute() - Abastecimento gravado`,
    );
  });
});