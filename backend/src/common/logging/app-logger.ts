import { Injectable } from '@nestjs/common';
import { getRequestContext, requestContextStorage } from '../correlation/request-context.js';
import { newUuid } from '../correlation/uuid.js';

@Injectable()
export class AppLogger {
  info(className: string, functionName: string, message: string): void {
    this.emit('log', className, functionName, message);
  }

  warn(className: string, functionName: string, message: string): void {
    this.emit('warn', className, functionName, message);
  }

  error(className: string, functionName: string, message: string): void {
    this.emit('error', className, functionName, message);
  }

  private emit(
    method: 'log' | 'warn' | 'error',
    className: string,
    functionName: string,
    message: string,
  ): void {
    const correlationId = this.resolveCorrelationId();
    const line = `[correlationId=${correlationId}] ${className}.${functionName}() - ${message}`;
    console[method](line);
  }

  private resolveCorrelationId(): string {
    const store = getRequestContext();
    if (store?.correlationId) {
      return store.correlationId;
    }

    const generated = newUuid();
    if (store) {
      store.correlationId = generated;
      return generated;
    }

    requestContextStorage.enterWith({ correlationId: generated });
    return generated;
  }
}