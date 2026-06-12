import axios from "axios";
import { AUTH_STORAGE_KEYS } from "@/lib/auth-storage";
import { demoApiAdapter } from "@/lib/demo/demo-api-adapter";

export const API_URL =
  process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5050/api/v1";

/**
 * Portfolio demo mode.
 * This frontend is deployed to Vercel without the backend.
 * All API requests are handled by the in-browser demo API adapter.
 */
export const IS_DEMO_MODE = true;

export const api = axios.create({
  baseURL: API_URL,
  adapter: IS_DEMO_MODE ? demoApiAdapter : undefined,
  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.request.use((config) => {
  if (typeof window === "undefined") return config;

  const requestUrl = String(config.url ?? "");

  if (
    requestUrl.includes("/auth/login") ||
    requestUrl.includes("/auth/register")
  ) {
    return config;
  }

  const pathname = window.location.pathname;

  let token: string | null = null;

  if (pathname.startsWith("/admin")) {
    token = localStorage.getItem(AUTH_STORAGE_KEYS.adminToken);
  } else if (pathname.startsWith("/driver")) {
    token = localStorage.getItem(AUTH_STORAGE_KEYS.driverToken);
  } else {
    token = localStorage.getItem(AUTH_STORAGE_KEYS.customerToken);
  }

  token = token || localStorage.getItem(AUTH_STORAGE_KEYS.accessToken);

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});
