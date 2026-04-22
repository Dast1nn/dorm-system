import { lazy, Suspense, useEffect, useRef } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { PageLoader } from '../components/PageLoader';
import { AdminLayout } from '../layouts/AdminLayout';
import { useAuthStore } from '../store/authStore';
import { AUTH_LOGOUT_EVENT } from '../utils/storage';
import { ProtectedRoute } from '../components/ProtectedRoute';
import { RoleGuard } from '../components/RoleGuard';
import { appRoutes } from './appRoutes';

const LoginPage = lazy(() => import('../pages/LoginPage').then((module) => ({ default: module.LoginPage })));
const NotFoundPage = lazy(() => import('../pages/NotFoundPage').then((module) => ({ default: module.NotFoundPage })));

const routeFallback = <PageLoader message="Loading page..." />;

const AuthBootstrap = () => {
  const initializeAuth = useAuthStore((state) => state.initializeAuth);
  const logout = useAuthStore((state) => state.logout);
  const hasInitialized = useRef(false);

  useEffect(() => {
    if (!hasInitialized.current) {
      hasInitialized.current = true;
      void initializeAuth();
    }

    const handleLogout = () => logout();
    window.addEventListener(AUTH_LOGOUT_EVENT, handleLogout);

    return () => {
      window.removeEventListener(AUTH_LOGOUT_EVENT, handleLogout);
    };
  }, [initializeAuth, logout]);

  return null;
};

export const AppRouter = () => (
  <BrowserRouter>
    <AuthBootstrap />
    <Suspense fallback={routeFallback}>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route
          element={
            <ProtectedRoute>
              <AdminLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<Navigate replace to="/dashboard" />} />
          {appRoutes.map((route) => (
            <Route
              key={route.path}
              path={route.path}
              element={<RoleGuard allowedRoles={route.roles}>{route.element}</RoleGuard>}
            />
          ))}
        </Route>
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Suspense>
  </BrowserRouter>
);
