import { useSyncExternalStore } from 'react';
import type { User } from '../types';

const TOKEN_KEY = 'todo_app_token';
const USER_KEY = 'todo_app_user';

function getToken(): string | null {
  return sessionStorage.getItem(TOKEN_KEY);
}

function getStoredUser(): User | null {
  try {
    const raw = sessionStorage.getItem(USER_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as User;
  } catch {
    return null;
  }
}

type Listener = () => void;
const listeners = new Set<Listener>();

function subscribe(listener: Listener): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function getSnapshot(): { user: User | null; token: string | null } {
  return { user: getStoredUser(), token: getToken() };
}

function setAuth(token: string | null, user: User | null): void {
  if (token) sessionStorage.setItem(TOKEN_KEY, token);
  else sessionStorage.removeItem(TOKEN_KEY);
  if (user) sessionStorage.setItem(USER_KEY, JSON.stringify(user));
  else sessionStorage.removeItem(USER_KEY);
  listeners.forEach((l) => l());
}

export function useAuth(): { user: User | null; isAuthenticated: boolean; token: string | null } {
  const snapshot = useSyncExternalStore(subscribe, getSnapshot, getSnapshot);
  return {
    user: snapshot.user,
    token: snapshot.token,
    isAuthenticated: Boolean(snapshot.token),
  };
}

export function setAuthState(token: string | null, user: User | null): void {
  setAuth(token, user);
}

export function clearAuth(): void {
  setAuth(null, null);
}
