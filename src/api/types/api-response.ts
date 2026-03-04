/**
 * Centralized API response and error types.
 * Discriminated unions for type-safe handling.
 */

export interface ApiErrorBody {
  code?: string;
  message: string;
  status?: number;
}

export type ApiResponseSuccess<T> = {
  success: true;
  data: T;
};

export type ApiResponseFailure = {
  success: false;
  error: ApiErrorBody;
};

export type ApiResponse<T> = ApiResponseSuccess<T> | ApiResponseFailure;

export function isApiSuccess<T>(r: ApiResponse<T>): r is ApiResponseSuccess<T> {
  return r.success === true;
}

export function isApiFailure<T>(r: ApiResponse<T>): r is ApiResponseFailure {
  return r.success === false;
}
