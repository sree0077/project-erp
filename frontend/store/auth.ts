import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { AuthState, LoginCredentials } from '@/lib/types';
import { authService } from '@/lib/auth';

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      isAuthenticated: false,
      user: null,
      token: null,

      login: async (credentials: LoginCredentials) => {
        try {
          const { user, token } = await authService.login(credentials);
          set({
            isAuthenticated: true,
            user,
            token,
          });
        } catch (error) {
          throw error;
        }
      },

      logout: async () => {
        try {
          await authService.logout();
        } finally {
          set({
            isAuthenticated: false,
            user: null,
            token: null,
          });
        }
      },

      updateProfile: async (data) => {
        try {
          const updatedUser = await authService.updateProfile(data);
          set((state) => ({
            user: state.user ? { ...state.user, ...updatedUser } : updatedUser,
          }));
        } catch (error) {
          throw error;
        }
      },
    }),
    {
      name: 'auth-storage',
      partialize: (state) => ({
        isAuthenticated: state.isAuthenticated,
        user: state.user,
        token: state.token,
      }),
    }
  )
);