import type { AppRole, AuthUser } from '../types';

export const STORAGE_KEYS = {
  token: 'dorm_admin_token',
  role: 'dorm_admin_role',
  user: 'dorm_admin_user',
} as const;

export const AUTH_LOGOUT_EVENT = 'dorm:auth-logout';

const parseJson = <T>(value: string | null): T | null => {
  if (!value) {
    return null;
  }

  try {
    return JSON.parse(value) as T;
  } catch {
    return null;
  }
};

export const getStoredToken = () => localStorage.getItem(STORAGE_KEYS.token);

export const getStoredRole = (): AppRole | null => {
  const role = localStorage.getItem(STORAGE_KEYS.role);
  return role as AppRole | null;
};

export const getStoredUser = () => parseJson<AuthUser>(localStorage.getItem(STORAGE_KEYS.user));

export const setAuthStorage = (payload: {
  token?: string | null;
  role?: AppRole | null;
  user?: AuthUser | null;
}) => {
  if (payload.token) {
    localStorage.setItem(STORAGE_KEYS.token, payload.token);
  } else if (payload.token === null) {
    localStorage.removeItem(STORAGE_KEYS.token);
  }

  if (payload.role) {
    localStorage.setItem(STORAGE_KEYS.role, payload.role);
  } else if (payload.role === null) {
    localStorage.removeItem(STORAGE_KEYS.role);
  }

  if (payload.user) {
    localStorage.setItem(STORAGE_KEYS.user, JSON.stringify(payload.user));
  } else if (payload.user === null) {
    localStorage.removeItem(STORAGE_KEYS.user);
  }
};

export const clearAuthStorage = () => {
  localStorage.removeItem(STORAGE_KEYS.token);
  localStorage.removeItem(STORAGE_KEYS.role);
  localStorage.removeItem(STORAGE_KEYS.user);
};
