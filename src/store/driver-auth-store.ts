"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { AuthUser } from "@/types/auth";
import { AUTH_STORAGE_KEYS, clearAllAuthStorage } from "@/lib/auth-storage";

type DriverAuthState = {
  driver: AuthUser | null;
  token: string | null;
  isDriverAuthenticated: boolean;
  hasHydrated: boolean;

  setHasHydrated: (value: boolean) => void;
  setDriverAuth: (payload: { driver: AuthUser; token: string }) => void;
  logoutDriver: () => void;
};

export const useDriverAuthStore = create<DriverAuthState>()(
  persist(
    (set) => ({
      driver: null,
      token: null,
      isDriverAuthenticated: false,
      hasHydrated: false,

      setHasHydrated: (value) => {
        set({ hasHydrated: value });
      },

      setDriverAuth: ({ driver, token }) => {
        clearAllAuthStorage();

        if (typeof window !== "undefined") {
          localStorage.setItem(AUTH_STORAGE_KEYS.accessToken, token);
          localStorage.setItem(AUTH_STORAGE_KEYS.driverToken, token);
        }

        set({
          driver,
          token,
          isDriverAuthenticated: true,
        });
      },

      logoutDriver: () => {
        clearAllAuthStorage();

        set({
          driver: null,
          token: null,
          isDriverAuthenticated: false,
        });
      },
    }),
    {
      name: AUTH_STORAGE_KEYS.driverStore,
      partialize: (state) => ({
        driver: state.driver,
        token: state.token,
        isDriverAuthenticated: state.isDriverAuthenticated,
      }),
      onRehydrateStorage: () => (state) => {
        state?.setHasHydrated(true);
      },
    },
  ),
);
