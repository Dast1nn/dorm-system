import { create } from 'zustand';
import { authService } from '../services/auth.service';
import type { AppRole, AuthUser, LoginCredentials } from '../types';
import { clearAuthStorage, getStoredRole, getStoredToken, getStoredUser, setAuthStorage } from '../utils/storage';

interface AuthState {
  initialized: boolean;
  isLoading: boolean;
  token: string | null;
  role: AppRole | null;
  user: AuthUser | null;
  initializeAuth: () => Promise<void>;
  fetchCurrentUser: () => Promise<AuthUser>;
  login: (credentials: LoginCredentials) => Promise<void>;
  logout: (redirectToLogin?: boolean) => void;
}

const resetState = {
  token: null,
  role: null,
  user: null,
};

export const useAuthStore = create<AuthState>((set, get) => ({
  initialized: false,
  isLoading: false,
  token: getStoredToken(),
  role: getStoredRole(),
  user: getStoredUser(),

  initializeAuth: async () => {
    const token = getStoredToken();

    if (!token) {
      set({
        ...resetState,
        initialized: true,
      });
      return;
    }

    set({
      isLoading: true,
      token,
      role: getStoredRole(),
      user: getStoredUser(),
    });

    try {
      const user = await authService.fetchCurrentUser();
      setAuthStorage({
        token,
        role: user.role,
        user,
      });
      set({
        token,
        role: user.role,
        user,
        initialized: true,
        isLoading: false,
      });
    } catch {
      clearAuthStorage();
      set({
        ...resetState,
        initialized: true,
        isLoading: false,
      });
    }
  },

  fetchCurrentUser: async () => {
    const token = get().token ?? getStoredToken();

    if (!token) {
      throw new Error('Missing authentication token.');
    }

    const user = await authService.fetchCurrentUser();
    setAuthStorage({
      token,
      role: user.role,
      user,
    });
    set({
      token,
      role: user.role,
      user,
    });

    return user;
  },

  login: async (credentials) => {
    set({ isLoading: true });

    try {
      const { token } = await authService.login(credentials);
      setAuthStorage({
        token,
        role: null,
        user: null,
      });

      const user = await authService.fetchCurrentUser();

      setAuthStorage({
        token,
        role: user.role,
        user,
      });

      set({
        token,
        role: user.role,
        user,
        initialized: true,
        isLoading: false,
      });
    } catch (error) {
      clearAuthStorage();
      set({
        ...resetState,
        initialized: true,
        isLoading: false,
      });
      throw error;
    }
  },

  logout: (redirectToLogin = true) => {
    clearAuthStorage();
    set({
      ...resetState,
      initialized: true,
      isLoading: false,
    });

    if (redirectToLogin && typeof window !== 'undefined') {
      window.location.replace('/login');
    }
  },
}));
