export const AUTH_STORAGE_KEYS = {
  accessToken: "access_token",
  customerToken: "customer_token",
  adminToken: "admin_token",
  driverToken: "driver_token",

  customerStore: "premium-cannabis-auth",
  adminStore: "premium-cannabis-admin-auth",
  driverStore: "premium-cannabis-driver-auth",
};

export function clearAllAuthStorage() {
  if (typeof window === "undefined") return;

  localStorage.removeItem(AUTH_STORAGE_KEYS.accessToken);
  localStorage.removeItem(AUTH_STORAGE_KEYS.customerToken);
  localStorage.removeItem(AUTH_STORAGE_KEYS.adminToken);
  localStorage.removeItem(AUTH_STORAGE_KEYS.driverToken);

  localStorage.removeItem(AUTH_STORAGE_KEYS.customerStore);
  localStorage.removeItem(AUTH_STORAGE_KEYS.adminStore);
  localStorage.removeItem(AUTH_STORAGE_KEYS.driverStore);
}
