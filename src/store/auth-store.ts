"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { AuthUser } from "@/types/auth";
import { AUTH_STORAGE_KEYS, clearAllAuthStorage } from "@/lib/auth-storage";

type AuthState = {
  user: AuthUser | null;
  token: string | null;
  isAuthenticated: boolean;
  hasHydrated: boolean;

  setHasHydrated: (value: boolean) => void;
  setAuth: (payload: { user: AuthUser; token: string }) => void;
  logout: () => void;
};

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      token: null,
      isAuthenticated: false,
      hasHydrated: false,

      setHasHydrated: (value) => {
        set({ hasHydrated: value });
      },

      setAuth: ({ user, token }) => {
        clearAllAuthStorage();

        if (typeof window !== "undefined") {
          localStorage.setItem(AUTH_STORAGE_KEYS.accessToken, token);
          localStorage.setItem(AUTH_STORAGE_KEYS.customerToken, token);
        }

        set({
          user,
          token,
          isAuthenticated: true,
        });
      },

      logout: () => {
        clearAllAuthStorage();

        set({
          user: null,
          token: null,
          isAuthenticated: false,
        });
      },
    }),
    {
      name: AUTH_STORAGE_KEYS.customerStore,
      partialize: (state) => ({
        user: state.user,
        token: state.token,
        isAuthenticated: state.isAuthenticated,
      }),
      onRehydrateStorage: () => (state) => {
        state?.setHasHydrated(true);
      },
    },
  ),
);
