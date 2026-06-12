"use client";

import Link from "next/link";
import { ReactNode } from "react";
import { usePathname } from "next/navigation";
import { LogOut, PackageCheck, Truck, UserRound } from "lucide-react";
import { cn } from "@/lib/cn";
import { useDriverAuthStore } from "@/store/driver-auth-store";

const driverNav = [
  {
    label: "Deliveries",
    href: "/driver/deliveries",
    icon: Truck,
  },
  {
    label: "Profile",
    href: "/driver/profile",
    icon: UserRound,
  },
];

export function DriverShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const logoutDriver = useDriverAuthStore((state) => state.logoutDriver);

  return (
    <main className="min-h-screen bg-[var(--app-bg-soft)] text-[var(--text-main)]">
      <header className="fixed left-0 right-0 top-0 z-50 hidden px-8 py-5 md:block">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between">
          <Link
            href="/driver/deliveries"
            className="inline-flex items-center gap-3 rounded-full bg-[var(--surface)] px-4 py-3 text-sm font-black shadow-sm"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--yellow)]">
              <PackageCheck className="h-5 w-5" />
            </span>
            Driver Console
          </Link>

          <nav className="flex items-center gap-2 rounded-full bg-[#263020] p-2 shadow-2xl">
            {driverNav.map((item) => {
              const Icon = item.icon;
              const active = pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "flex items-center gap-2 rounded-full px-4 py-3 text-xs font-black uppercase transition",
                    active
                      ? "bg-[var(--yellow)] text-[#263020]"
                      : "text-[var(--cream)]/75 hover:bg-white/10 hover:text-white",
                  )}
                >
                  <Icon className="h-4 w-4" />
                  {item.label}
                </Link>
              );
            })}

            <button
              onClick={logoutDriver}
              className="flex items-center gap-2 rounded-full px-4 py-3 text-xs font-black uppercase text-[var(--cream)]/75 hover:bg-white/10 hover:text-white"
            >
              <LogOut className="h-4 w-4" />
              Logout
            </button>
          </nav>
        </div>
      </header>

      <div className="pb-28 md:pb-12">{children}</div>

      <nav className="safe-bottom fixed inset-x-0 bottom-0 z-50 px-4 pb-3 md:hidden">
        <div className="mx-auto max-w-[430px] rounded-[28px] bg-[#263020] px-3 py-3 shadow-2xl">
          <div className="grid grid-cols-2 items-center gap-2">
            {driverNav.map((item) => {
              const Icon = item.icon;
              const active = pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "flex flex-col items-center justify-center gap-1 rounded-2xl px-2 py-3 text-[10px] font-black uppercase tracking-tight transition",
                    active
                      ? "bg-[var(--yellow)] text-[#263020]"
                      : "text-[#f7f8df]/70",
                  )}
                >
                  <Icon className="h-5 w-5" strokeWidth={2.5} />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </div>
        </div>
      </nav>
    </main>
  );
}
