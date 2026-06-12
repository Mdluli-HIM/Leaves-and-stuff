"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Home,
  PackageSearch,
  ReceiptText,
  ShoppingBag,
  User,
} from "lucide-react";
import { cn } from "@/lib/cn";
import { useCartStore } from "@/store/cart-store";

const navItems = [
  {
    label: "Home",
    icon: Home,
    href: "/",
  },
  {
    label: "Shop",
    icon: PackageSearch,
    href: "/shop",
  },
  {
    label: "Cart",
    icon: ShoppingBag,
    href: "/cart",
  },
  {
    label: "Orders",
    icon: ReceiptText,
    href: "/orders",
  },
  {
    label: "Profile",
    icon: User,
    href: "/profile",
  },
];

export function BottomNav() {
  const pathname = usePathname();
  const totalItems = useCartStore((state) => state.totalItems);

  function isActive(href: string) {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  }

  return (
    <>
      <nav className="safe-bottom fixed inset-x-0 bottom-0 z-50 px-4 pb-3 md:hidden">
        <div className="mx-auto max-w-[430px] border border-[#242424] bg-[#242424] px-3 py-3">
          <div className="grid grid-cols-5 items-center gap-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = isActive(item.href);

              return (
                <Link
                  key={item.label}
                  href={item.href}
                  className={cn(
                    "relative flex flex-col items-center justify-center gap-1 px-2 py-2 text-[10px] font-black uppercase tracking-tight transition",
                    active
                      ? "bg-[var(--gold)] text-white"
                      : "text-white/70",
                  )}
                >
                  <Icon className="h-5 w-5" strokeWidth={2.5} />

                  {item.label === "Cart" && totalItems > 0 ? (
                    <span className="absolute right-2 top-1 flex h-4 min-w-4 items-center justify-center bg-[var(--gold)] px-1 text-[9px] font-black text-white">
                      {totalItems}
                    </span>
                  ) : null}

                  <span>{item.label}</span>
                </Link>
              );
            })}
          </div>
        </div>
      </nav>

      <nav className="fixed left-1/2 top-6 z-50 hidden -translate-x-1/2 md:block">
        <div className="flex items-center gap-2 border border-[#242424] bg-[#242424] p-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.href);

            return (
              <Link
                key={item.label}
                href={item.href}
                className={cn(
                  "relative flex items-center gap-2 px-4 py-3 text-xs font-black uppercase tracking-tight transition",
                  active
                    ? "bg-[var(--gold)] text-white"
                    : "text-white/75 hover:bg-white/10 hover:text-white",
                )}
              >
                <Icon className="h-4 w-4" strokeWidth={2.5} />
                <span>{item.label}</span>

                {item.label === "Cart" && totalItems > 0 ? (
                  <span className="ml-1 flex h-5 min-w-5 items-center justify-center bg-[var(--gold)] px-1 text-[10px] font-black text-white">
                    {totalItems}
                  </span>
                ) : null}
              </Link>
            );
          })}
        </div>
      </nav>
    </>
  );
}
