import type { ReactNode } from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import type { AppRole } from '../types';
import { canAccessRole } from '../utils/roles';
import { useAuthStore } from '../store/authStore';

interface RoleGuardProps {
  allowedRoles: AppRole[];
  children?: ReactNode;
}

export const RoleGuard = ({ allowedRoles, children }: RoleGuardProps) => {
  const role = useAuthStore((state) => state.role);

  if (!canAccessRole(role, allowedRoles)) {
    return <Navigate replace to="/dashboard" />;
  }

  return children ? <>{children}</> : <Outlet />;
};
