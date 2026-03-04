/**
 * Environment-based API configuration.
 * All backend base URL and config live here.
 */

const VITE_API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

export const API_BASE_URL =
  typeof VITE_API_BASE_URL === 'string' && VITE_API_BASE_URL.length > 0
    ? VITE_API_BASE_URL.replace(/\/$/, '')
    : '';

export const getApiUrl = (path: string): string => {
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return API_BASE_URL ? `${API_BASE_URL}${normalized}` : normalized;
};
