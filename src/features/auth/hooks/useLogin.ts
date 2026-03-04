import { useMutation } from '@tanstack/react-query';
import { authApi } from '../services/authApi';
import { setAuthState } from './useAuth';
import type { LoginCredentials } from '../types';

export function useLogin() {
  return useMutation({
    mutationFn: (credentials: LoginCredentials) => authApi.login(credentials),
    onSuccess: (data) => {
      setAuthState(data.accessToken, data.user);
    },
  });
}
