/**
 * @sv/domain/errors — typed domain errors. Handlers map these 1:1 to HTTP.
 */
import type { ErrorCode } from '@sv/types';

const STATUS_FOR_CODE: Record<ErrorCode, number> = {
  VALIDATION_ERROR: 400,
  PRODUCT_INACTIVE: 400,
  PRODUCT_UNAVAILABLE: 400,
  INSUFFICIENT_STOCK: 400,
  INVALID_STATUS_TRANSITION: 400,
  PRODUCT_REFERENCED: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  CONFLICT: 409,
  METHOD_NOT_ALLOWED: 405,
  DB_NOT_CONFIGURED: 500,
  INTERNAL_ERROR: 500,
};

export class DomainError extends Error {
  readonly code: ErrorCode;
  readonly status: number;
  readonly details?: unknown;

  constructor(code: ErrorCode, message: string, details?: unknown) {
    super(message);
    this.name = 'DomainError';
    this.code = code;
    this.status = STATUS_FOR_CODE[code];
    this.details = details;
  }

  static validation(message: string, details?: unknown): DomainError {
    return new DomainError('VALIDATION_ERROR', message, details);
  }

  static notFound(message: string): DomainError {
    return new DomainError('NOT_FOUND', message);
  }
}
