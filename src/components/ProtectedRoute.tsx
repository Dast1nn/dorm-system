import type { ReactNode } from 'react';
import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import { PageLoader } from './PageLoader';

interface ProtectedRouteProps {
  children?: ReactNode;
}

export const ProtectedRoute = ({ children }: ProtectedRouteProps) => {
  const location = useLocation();
  const initialized = useAuthStore((state) => state.initialized);
  const token = useAuthStore((state) => state.token);
  const user = useAuthStore((state) => state.user);

  if (!initialized) {
    return <PageLoader message="Restoring your session..." />;
  }

  if (!token || !user) {
    return <Navigate replace state={{ from: location }} to="/login" />;
  }

  return children ? <>{children}</> : <Outlet />;
};
