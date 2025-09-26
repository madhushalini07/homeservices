import { useEffect, useState } from 'react';

export const AUTH_KEY = 'protasker_authed';
export const AUTH_EVENT = 'protasker-auth-change';
export const AUTH_USER_KEY = 'protasker_user';

export function setAuthed(value: boolean) {
  if (value) {
    localStorage.setItem(AUTH_KEY, '1');
  } else {
    localStorage.removeItem(AUTH_KEY);
    localStorage.removeItem(AUTH_USER_KEY);
  }
  window.dispatchEvent(new Event(AUTH_EVENT));
}

export function getAuthed(): boolean {
  return typeof window !== 'undefined' && localStorage.getItem(AUTH_KEY) === '1';
}

export function useAuthed(): boolean {
  const [authed, setAuthedState] = useState<boolean>(getAuthed());

  useEffect(() => {
    const handler = () => setAuthedState(getAuthed());
    window.addEventListener('storage', handler);
    window.addEventListener(AUTH_EVENT, handler as EventListener);
    return () => {
      window.removeEventListener('storage', handler);
      window.removeEventListener(AUTH_EVENT, handler as EventListener);
    };
  }, []);

  return authed;
}

export type AuthUser = {
  id: number;
  name: string;
  email: string;
  avatarUrl?: string | null;
};

export function setAuthUser(user: AuthUser | null) {
  if (user) {
    localStorage.setItem(AUTH_USER_KEY, JSON.stringify(user));
  } else {
    localStorage.removeItem(AUTH_USER_KEY);
  }
  window.dispatchEvent(new Event(AUTH_EVENT));
}

export function getAuthUser(): AuthUser | null {
  try {
    const raw = localStorage.getItem(AUTH_USER_KEY);
    return raw ? (JSON.parse(raw) as AuthUser) : null;
  } catch {
    return null;
  }
}

export function useAuthUser(): AuthUser | null {
  const [user, setUser] = useState<AuthUser | null>(getAuthUser());

  useEffect(() => {
    const handler = () => setUser(getAuthUser());
    window.addEventListener('storage', handler);
    window.addEventListener(AUTH_EVENT, handler as EventListener);
    return () => {
      window.removeEventListener('storage', handler);
      window.removeEventListener(AUTH_EVENT, handler as EventListener);
    };
  }, []);

  return user;
}
