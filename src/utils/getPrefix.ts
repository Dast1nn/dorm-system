import type { AppRole } from '../types';
import { getStoredRole } from './storage';

export const getPrefix = (role?: AppRole | null) =>
  (role ?? getStoredRole()) === 'LEAD_ADMIN' ? '/lead-admin' : '/admin';

export const buildRoleAwarePath = (path: string, role?: AppRole | null) => {
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  return `${getPrefix(role)}${normalizedPath}`;
};
