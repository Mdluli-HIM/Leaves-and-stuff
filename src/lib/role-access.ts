export function hasAdminAccess(role?: string | null): boolean {
  return role === "ADMIN" || role === "SUPER_ADMIN";
}

export function hasDriverAccess(role?: string | null): boolean {
  return role === "DRIVER";
}
