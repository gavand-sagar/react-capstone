import { useCallback } from 'react';
import { clearAuth } from './useAuth';

export function useLogout(): () => void {
  return useCallback(() => {
    clearAuth();
  }, []);
}
