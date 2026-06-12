"use client";

import { ReactNode, useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { Leaf, ShieldCheck, Truck } from "lucide-react";
import { useAdminAuthStore } from "@/store/admin-auth-store";
import { useDriverAuthStore } from "@/store/driver-auth-store";
import { useAuthStore } from "@/store/auth-store";

function GuardLoading({
  title = "Checking access",
  icon,
}: {
  title?: string;
  icon?: "admin" | "driver" | "customer";
}) {
  const Icon =
    icon === "admin" ? ShieldCheck : icon === "driver" ? Truck : Leaf;

  return (
    <main className="flex min-h-screen items-center justify-center bg-[var(--app-bg-soft)] px-5">
      <section className="w-full max-w-[420px] rounded-[34px] bg-[var(--surface)] p-7 text-center shadow-xl">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[var(--yellow)]">
          <Icon className="h-8 w-8" />
        </div>

        <h1 className="mt-5 text-[38px] font-black leading-[0.9] tracking-[-0.08em]">
          {title}
        </h1>

        <p className="mt-3 text-sm font-bold text-[var(--text-muted)]">
          Please wait while we confirm your session.
        </p>
      </section>
    </main>
  );
}

function safeRedirectPath(pathname: string, fallback: string) {
  if (!pathname.startsWith("/")) return fallback;
  return pathname;
}

export function AdminRouteGuard({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();

  const isAdminAuthenticated = useAdminAuthStore(
    (state) => state.isAdminAuthenticated,
  );
  const hasHydrated = useAdminAuthStore((state) => state.hasHydrated);

  const isLoginPage = pathname === "/admin/login";

  useEffect(() => {
    if (!hasHydrated) return;

    if (!isAdminAuthenticated && !isLoginPage) {
      const redirect = encodeURIComponent(safeRedirectPath(pathname, "/admin"));
      router.replace(`/admin/login?redirect=${redirect}`);
      return;
    }

    if (isAdminAuthenticated && isLoginPage) {
      router.replace("/admin/dashboard");
    }
  }, [hasHydrated, isAdminAuthenticated, isLoginPage, pathname, router]);

  if (!hasHydrated) {
    return <GuardLoading title="Checking admin access" icon="admin" />;
  }

  if (!isAdminAuthenticated && !isLoginPage) {
    return <GuardLoading title="Redirecting to admin login" icon="admin" />;
  }

  if (isAdminAuthenticated && isLoginPage) {
    return <GuardLoading title="Opening admin dashboard" icon="admin" />;
  }

  return <>{children}</>;
}

export function DriverRouteGuard({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();

  const isDriverAuthenticated = useDriverAuthStore(
    (state) => state.isDriverAuthenticated,
  );
  const hasHydrated = useDriverAuthStore((state) => state.hasHydrated);

  const isLoginPage = pathname === "/driver/login";

  useEffect(() => {
    if (!hasHydrated) return;

    if (!isDriverAuthenticated && !isLoginPage) {
      const redirect = encodeURIComponent(
        safeRedirectPath(pathname, "/driver"),
      );
      router.replace(`/driver/login?redirect=${redirect}`);
      return;
    }

    if (isDriverAuthenticated && isLoginPage) {
      router.replace("/driver/deliveries");
    }
  }, [hasHydrated, isDriverAuthenticated, isLoginPage, pathname, router]);

  if (!hasHydrated) {
    return <GuardLoading title="Checking driver access" icon="driver" />;
  }

  if (!isDriverAuthenticated && !isLoginPage) {
    return <GuardLoading title="Redirecting to driver login" icon="driver" />;
  }

  if (isDriverAuthenticated && isLoginPage) {
    return <GuardLoading title="Opening driver console" icon="driver" />;
  }

  return <>{children}</>;
}

export function CustomerRouteGuard({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();

  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const hasHydrated = useAuthStore((state) => state.hasHydrated);

  useEffect(() => {
    if (!hasHydrated) return;

    if (!isAuthenticated) {
      const redirect = encodeURIComponent(safeRedirectPath(pathname, "/"));
      router.replace(`/login?redirect=${redirect}`);
    }
  }, [hasHydrated, isAuthenticated, pathname, router]);

  if (!hasHydrated) {
    return <GuardLoading title="Checking customer access" icon="customer" />;
  }

  if (!isAuthenticated) {
    return <GuardLoading title="Redirecting to login" icon="customer" />;
  }

  return <>{children}</>;
}
