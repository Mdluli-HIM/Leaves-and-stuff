"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Home,
  LogIn,
  LogOut,
  Package,
  ReceiptText,
  ShoppingBag,
  UserRound,
} from "lucide-react";
import { useAuthStore } from "@/store/auth-store";
import { useCart } from "@/hooks/use-cart";

const navItems = [
  { label: "Home", href: "/", icon: Home },
  { label: "Shop", href: "/shop", icon: Package },
  { label: "Orders", href: "/orders", icon: ReceiptText },
  { label: "Profile", href: "/profile", icon: UserRound },
];

function isActivePath(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function CustomerNav() {
  const pathname = usePathname();
  const router = useRouter();

  const user = useAuthStore((state) => state.user);
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const logout = useAuthStore((state) => state.logout);

  const { data: cart } = useCart();
  const totalItems = cart?.totalItems ?? 0;

  function handleLogout() {
    logout();
    router.push("/login");
  }

  return (
    <>
      <header className="mb-12 border-b border-[var(--retail-line)] pb-5">
        <div className="flex items-center justify-between gap-5">
          <Link href="/" className="shrink-0">
            <p className="text-[10px] font-black uppercase tracking-[0.22em] text-[var(--retail-muted)]">
              Mpumalanga, South Africa
            </p>

            <h1 className="mt-1 text-[22px] font-black leading-none tracking-[-0.06em] text-[var(--retail-black)] md:text-[28px]">
              Leaves N Stuff Medical
            </h1>
          </Link>

          <nav className="hidden items-center gap-8 lg:flex">
            {navItems.map((item) => {
              const active = isActivePath(pathname, item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`group flex items-center gap-2 text-[12px] font-black uppercase tracking-[0.12em] transition ${
                    active
                      ? "text-[var(--retail-black)]"
                      : "text-[var(--retail-muted)] hover:text-[var(--retail-black)]"
                  }`}
                >
                  <item.icon
                    className={`h-4 w-4 transition ${
                      active
                        ? "text-[var(--retail-gold)]"
                        : "text-[var(--retail-muted)] group-hover:text-[var(--retail-gold)]"
                    }`}
                  />
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/cart"
              className="relative flex h-11 w-11 items-center justify-center border border-[var(--retail-line)] bg-white text-[var(--retail-black)] transition hover:border-[var(--retail-black)]"
              aria-label="Open cart"
            >
              <ShoppingBag className="h-5 w-5" />

              {totalItems > 0 ? (
                <span className="absolute -right-2 -top-2 flex h-5 min-w-5 items-center justify-center bg-[var(--retail-gold)] px-1 text-[10px] font-black text-white">
                  {totalItems}
                </span>
              ) : null}
            </Link>

            {isAuthenticated ? (
              <button
                onClick={handleLogout}
                className="hidden h-11 items-center gap-2 border border-[var(--retail-line)] bg-white px-4 text-[11px] font-black uppercase tracking-[0.12em] text-[var(--retail-muted)] transition hover:border-[var(--retail-black)] hover:text-[var(--retail-black)] md:flex"
              >
                <LogOut className="h-4 w-4" />
                Logout
              </button>
            ) : (
              <Link
                href="/login"
                className="hidden h-11 items-center gap-2 border border-[var(--retail-line)] bg-white px-4 text-[11px] font-black uppercase tracking-[0.12em] text-[var(--retail-muted)] transition hover:border-[var(--retail-black)] hover:text-[var(--retail-black)] md:flex"
              >
                <LogIn className="h-4 w-4" />
                Login
              </Link>
            )}
          </div>
        </div>

        {isAuthenticated && user ? (
          <p className="mt-4 text-[12px] font-bold text-[var(--retail-muted)]">
            Logged in as{" "}
            <span className="font-black text-[var(--retail-black)]">
              {user.firstName || user.email}
            </span>
          </p>
        ) : null}
      </header>

      <nav className="fixed bottom-0 left-0 right-0 z-50 border-t border-[var(--retail-line)] bg-white/95 px-3 py-2 backdrop-blur lg:hidden">
        <div className="grid grid-cols-5 gap-1">
          {navItems.map((item) => {
            const active = isActivePath(pathname, item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex flex-col items-center justify-center gap-1 px-2 py-2 text-[9px] font-black uppercase tracking-[0.08em] ${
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

          <Link
            href="/cart"
            className={`relative flex flex-col items-center justify-center gap-1 px-2 py-2 text-[9px] font-black uppercase tracking-[0.08em] ${
              pathname.startsWith("/cart")
                ? "text-[var(--retail-gold)]"
                : "text-[var(--retail-muted)]"
            }`}
          >
            <ShoppingBag className="h-5 w-5" />
            Cart
            {totalItems > 0 ? (
              <span className="absolute right-4 top-1 flex h-4 min-w-4 items-center justify-center bg-[var(--retail-gold)] px-1 text-[9px] font-black text-white">
                {totalItems}
              </span>
            ) : null}
          </Link>
        </div>
      </nav>
    </>
  );
}
