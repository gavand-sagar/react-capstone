import { useMutation } from '@tanstack/react-query';
import { authApi } from '../services/authApi';
import { setAuthState } from './useAuth';
import type { RegisterCredentials } from '../types';

export function useRegister() {
  return useMutation({
    mutationFn: (credentials: RegisterCredentials) => authApi.register(credentials),
    onSuccess: (data) => {
      setAuthState(data.accessToken, data.user);
    },
  });
}
