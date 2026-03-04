/**
 * Centralized Axios instance with interceptors.
 * - Request: attach Authorization header from token getter
 * - Response: normalize errors to ApiError; 401 clears token and can trigger redirect
 */

import axios, { type AxiosError } from 'axios';
import { API_BASE_URL } from './endpoints';
import { ApiError } from './errors';

export type TokenGetter = () => string | null;

let tokenGetter: TokenGetter = () => null;

export function setTokenGetter(getter: TokenGetter): void {
  tokenGetter = getter;
}

export type OnUnauthorized = () => void;

let onUnauthorized: OnUnauthorized = () => {};

export function setOnUnauthorized(handler: OnUnauthorized): void {
  onUnauthorized = handler;
}

const client = axios.create({
  baseURL: API_BASE_URL || undefined,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 15000,
});

client.interceptors.request.use((config) => {
  const token = tokenGetter();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

client.interceptors.response.use(
  (response) => response,
  (error: AxiosError<{ message?: string; code?: string }>) => {
    const status = error.response?.status;
    const data = error.response?.data;
    const message =
      (data && typeof data === 'object' && typeof data.message === 'string'
        ? data.message
        : null) ||
      error.message ||
      'Request failed';

    if (status === 401) {
      onUnauthorized();
    }

    const apiError = new ApiError({
      message,
      code: data && typeof data === 'object' && typeof data.code === 'string' ? data.code : undefined,
      status: status ?? undefined,
      original: error,
    });

    return Promise.reject(apiError);
  }
);

export default client;
