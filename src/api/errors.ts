/**
 * Centralized API error types for consistent handling.
 */

export interface ApiErrorDetails {
  code?: string;
  message: string;
  status?: number;
  original?: unknown;
}

export class ApiError extends Error {
  readonly code?: string;
  readonly status?: number;
  readonly original?: unknown;

  constructor(details: ApiErrorDetails) {
    super(details.message);
    this.name = 'ApiError';
    this.code = details.code;
    this.status = details.status;
    this.original = details.original;
    Object.setPrototypeOf(this, ApiError.prototype);
  }

  isUnauthorized(): boolean {
    return this.status === 401;
  }

  isForbidden(): boolean {
    return this.status === 403;
  }

  isNotFound(): boolean {
    return this.status === 404;
  }
}
