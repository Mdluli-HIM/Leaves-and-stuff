"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { AuthUser } from "@/types/auth";
import { AUTH_STORAGE_KEYS, clearAllAuthStorage } from "@/lib/auth-storage";

type AdminAuthState = {
  admin: AuthUser | null;
  token: string | null;
  isAdminAuthenticated: boolean;
  hasHydrated: boolean;

  setHasHydrated: (value: boolean) => void;
  setAdminAuth: (payload: { admin: AuthUser; token: string }) => void;
  logoutAdmin: () => void;
};

export const useAdminAuthStore = create<AdminAuthState>()(
  persist(
    (set) => ({
      admin: null,
      token: null,
      isAdminAuthenticated: false,
      hasHydrated: false,

      setHasHydrated: (value) => {
        set({ hasHydrated: value });
      },

      setAdminAuth: ({ admin, token }) => {
        clearAllAuthStorage();

        if (typeof window !== "undefined") {
          localStorage.setItem(AUTH_STORAGE_KEYS.accessToken, token);
          localStorage.setItem(AUTH_STORAGE_KEYS.adminToken, token);
        }

        set({
          admin,
          token,
          isAdminAuthenticated: true,
        });
      },

      logoutAdmin: () => {
        clearAllAuthStorage();

        set({
          admin: null,
          token: null,
          isAdminAuthenticated: false,
        });
      },
    }),
    {
      name: AUTH_STORAGE_KEYS.adminStore,
      partialize: (state) => ({
        admin: state.admin,
        token: state.token,
        isAdminAuthenticated: state.isAdminAuthenticated,
      }),
      onRehydrateStorage: () => (state) => {
        state?.setHasHydrated(true);
      },
    },
  ),
);
