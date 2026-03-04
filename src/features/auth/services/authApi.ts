import { apiClient } from '../../../api';
import type { LoginCredentials, RegisterCredentials, AuthTokens } from '../types';

const AUTH_PREFIX = '/auth';

export const authApi = {
  login: async (credentials: LoginCredentials): Promise<AuthTokens> => {
    const { data } = await apiClient.post<AuthTokens>(`${AUTH_PREFIX}/login`, credentials);
    return data;
  },

  register: async (credentials: RegisterCredentials): Promise<AuthTokens> => {
    const { data } = await apiClient.post<AuthTokens>(`${AUTH_PREFIX}/register`, credentials);
    return data;
  },
};
