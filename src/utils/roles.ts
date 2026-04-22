import type { AppRole } from '../types';

export const ALL_ADMIN_ROLES: AppRole[] = ['LEAD_ADMIN', 'BOYS_ADMIN', 'GIRLS_ADMIN'];
export const LEAD_ADMIN_ONLY: AppRole[] = ['LEAD_ADMIN'];
export const GENDER_ADMIN_ROLES: AppRole[] = ['BOYS_ADMIN', 'GIRLS_ADMIN'];

export const canAccessRole = (role: AppRole | null | undefined, allowedRoles: AppRole[]) => {
  if (!role) {
    return false;
  }

  return allowedRoles.includes(role);
};

export const getRoleLabel = (role: AppRole | null | undefined) => {
  switch (role) {
    case 'LEAD_ADMIN':
      return 'Lead Admin';
    case 'BOYS_ADMIN':
      return 'Boys Admin';
    case 'GIRLS_ADMIN':
      return 'Girls Admin';
    default:
      return 'Unknown Role';
  }
};
