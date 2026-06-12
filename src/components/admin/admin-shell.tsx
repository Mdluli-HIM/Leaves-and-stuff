"use client";

import Link from "next/link";
import { ReactNode, useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import {
  Boxes,
  CreditCard,
  LayoutDashboard,
  LogOut,
  Package,
  ReceiptText,
  Settings,
  ShieldCheck,
  ShoppingBag,
  Store,
  Truck,
  Users,
} from "lucide-react";
import { useAdminAuthStore } from "@/store/admin-auth-store";

const adminNavItems = [
  {
    label: "Dashboard",
    href: "/admin/dashboard",
    icon: LayoutDashboard,
  },
  {
    label: "Orders",
    href: "/admin/orders",
    icon: ReceiptText,
  },
  {
    label: "Products",
    href: "/admin/products",
    icon: ShoppingBag,
  },
  {
    label: "Inventory",
    href: "/admin/inventory",
    icon: Boxes,
  },
  {
    label: "Payments",
    href: "/admin/payments",
    icon: CreditCard,
  },
  {
    label: "Drivers",
    href: "/admin/drivers",
    icon: Truck,
  },
  {
    label: "Customers",
    href: "/admin/customers",
    icon: Users,
  },
  {
    label: "Settings",
    href: "/admin/settings",
    icon: Settings,
  },
];

function isActivePath(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

function AdminLoadingScreen() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[var(--retail-bg)] px-5">
      <div className="border border-[var(--retail-line)] bg-white p-8 text-center">
        <ShieldCheck className="mx-auto h-8 w-8 text-[var(--retail-gold)]" />

        <p className="mt-5 text-[11px] font-black uppercase tracking-[0.18em] text-[var(--retail-muted)]">
          Checking admin session
        </p>

        <h1 className="mt-3 text-[42px] font-black leading-[0.86] tracking-[-0.08em] text-[var(--retail-black)]">
          Loading.
        </h1>
      </div>
    </main>
  );
}

export function AdminShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();

  const admin = useAdminAuthStore((state) => state.admin);
  const hasHydrated = useAdminAuthStore((state) => state.hasHydrated);
  const isAdminAuthenticated = useAdminAuthStore(
    (state) => state.isAdminAuthenticated,
  );
  const logoutAdmin = useAdminAuthStore((state) => state.logoutAdmin);

  useEffect(() => {
    if (hasHydrated && !isAdminAuthenticated) {
      router.replace("/admin/login");
    }
  }, [hasHydrated, isAdminAuthenticated, router]);

  function handleLogout() {
    logoutAdmin();
    router.push("/admin/login");
  }

  if (!hasHydrated || !isAdminAuthenticated) {
    return <AdminLoadingScreen />;
  }

  return (
    <div className="min-h-screen bg-[var(--retail-bg)] text-[var(--retail-black)]">
      {/* Desktop sidebar */}
      <aside className="fixed left-0 top-0 z-40 hidden h-screen w-[286px] border-r border-[var(--retail-line)] bg-white lg:block">
        <div className="flex h-full flex-col">
          <div className="border-b border-[var(--retail-line)] p-6">
            <Link href="/admin/dashboard" className="block">
              <div className="flex h-12 w-12 items-center justify-center border border-[var(--retail-line)] bg-[#efeeeb]">
                <Store className="h-6 w-6 text-[var(--retail-gold)]" />
              </div>

              <p className="mt-6 text-[10px] font-black uppercase tracking-[0.22em] text-[var(--retail-muted)]">
                Admin console
              </p>

              <h1 className="mt-2 text-[28px] font-black leading-[0.9] tracking-[-0.08em] text-[var(--retail-black)]">
                Leaves N Stuff Medical
              </h1>
            </Link>
          </div>

          <nav className="app-scrollbar flex-1 overflow-y-auto p-3">
            {adminNavItems.map((item) => {
              const active = isActivePath(pathname, item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`group mb-1 flex min-h-14 items-center justify-between border px-4 transition ${
                    active
                      ? "border-[var(--retail-black)] bg-[var(--retail-charcoal)] text-white"
                      : "border-transparent bg-white text-[var(--retail-muted)] hover:border-[var(--retail-line)] hover:text-[var(--retail-black)]"
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <item.icon
                      className={`h-5 w-5 ${
                        active
                          ? "text-[var(--retail-gold)]"
                          : "text-[var(--retail-muted)] group-hover:text-[var(--retail-gold)]"
                      }`}
                    />

                    <span className="text-[12px] font-black uppercase tracking-[0.12em]">
                      {item.label}
                    </span>
                  </span>

                  {active ? (
                    <span className="h-2 w-2 bg-[var(--retail-gold)]" />
                  ) : null}
                </Link>
              );
            })}
          </nav>

          <div className="border-t border-[var(--retail-line)] p-4">
            <div className="border border-[var(--retail-line)] bg-[#f7f7f5] p-4">
              <p className="text-[10px] font-black uppercase tracking-[0.16em] text-[var(--retail-muted)]">
                Logged in
              </p>

              <p className="mt-2 truncate text-sm font-black text-[var(--retail-black)]">
                {admin?.firstName || admin?.email || "Admin"}
              </p>

              <p className="mt-1 text-xs font-bold text-[var(--retail-muted)]">
                Store administrator
              </p>
            </div>

            <button
              onClick={handleLogout}
              className="mt-3 flex h-12 w-full items-center justify-center gap-2 border border-[var(--retail-line)] bg-white text-[11px] font-black uppercase tracking-[0.12em] text-[var(--retail-muted)] transition hover:border-red-700 hover:text-red-700"
            >
              <LogOut className="h-4 w-4" />
              Logout
            </button>
          </div>
        </div>
      </aside>

      {/* Mobile top bar */}
      <header className="sticky top-0 z-40 border-b border-[var(--retail-line)] bg-white/95 px-5 py-4 backdrop-blur lg:hidden">
        <div className="flex items-center justify-between gap-4">
          <Link href="/admin/dashboard">
            <p className="text-[10px] font-black uppercase tracking-[0.2em] text-[var(--retail-muted)]">
              Admin console
            </p>

            <h1 className="mt-1 text-[22px] font-black leading-none tracking-[-0.07em]">
              Premium Store
            </h1>
          </Link>

          <button
            onClick={handleLogout}
            className="flex h-11 w-11 items-center justify-center border border-[var(--retail-line)] bg-white transition hover:border-red-700 hover:text-red-700"
            aria-label="Logout"
          >
            <LogOut className="h-5 w-5" />
          </button>
        </div>
      </header>

      {/* Page content */}
      <main className="min-h-screen lg:pl-[286px]">
        <div className="w-full px-5 pb-28 pt-6 md:px-8 lg:px-10 lg:pb-10">
          {children}
        </div>
      </main>

      {/* Mobile bottom nav */}
      <nav className="fixed bottom-0 left-0 right-0 z-50 border-t border-[var(--retail-line)] bg-white/95 px-3 py-2 backdrop-blur lg:hidden">
        <div className="app-scrollbar flex gap-1 overflow-x-auto">
          {adminNavItems.map((item) => {
            const active = isActivePath(pathname, item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex min-w-[82px] flex-col items-center justify-center gap-1 px-3 py-2 text-[9px] font-black uppercase tracking-[0.08em] transition ${
                  active
                    ? "text-[var(--retail-gold)]"
                    : "text-[var(--retail-muted)]"
                }`}
              >
                <item.icon className="h-5 w-5" />
                {item.label}
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
