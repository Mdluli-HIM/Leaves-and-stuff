"use client";

import Link from "next/link";
import { LogOut, Mail, Truck, UserRound } from "lucide-react";
import { useRouter } from "next/navigation";
import { DriverShell } from "@/components/driver/driver-shell";
import { useDriverAuthStore } from "@/store/driver-auth-store";

export default function DriverProfilePage() {
  const router = useRouter();

  const driver = useDriverAuthStore((state) => state.driver);
  const isDriverAuthenticated = useDriverAuthStore(
    (state) => state.isDriverAuthenticated,
  );
  const logoutDriver = useDriverAuthStore((state) => state.logoutDriver);

  function handleLogout() {
    logoutDriver();
    router.push("/driver/login");
  }

  if (!isDriverAuthenticated) {
    return (
      <DriverShell>
        <div className="flex min-h-screen items-center justify-center px-5">
          <section className="w-full max-w-[520px] rounded-[34px] bg-[var(--surface)] p-7 text-center shadow-xl">
            <h1 className="text-[44px] font-black leading-[0.9] tracking-[-0.08em]">
              Driver login required.
            </h1>

            <Link
              href="/driver/login"
              className="mt-7 flex h-14 items-center justify-center rounded-full bg-[var(--yellow)] text-base font-black"
            >
              Driver login
            </Link>
          </section>
        </div>
      </DriverShell>
    );
  }

  return (
    <DriverShell>
      <div className="w-full px-5 pt-6 md:px-8 md:pt-28 lg:px-12 xl:px-16 2xl:px-20">
        <header className="mb-7">
          <p className="text-[11px] font-black uppercase tracking-[0.16em] text-[var(--olive-dark)]">
            Driver account
          </p>

          <h1 className="mt-1 text-[48px] font-black leading-none tracking-[-0.08em] text-[var(--text-main)] md:text-[72px]">
            Profile
          </h1>
        </header>

        <section className="grid gap-6 lg:grid-cols-[1fr_420px]">
          <div className="rounded-[34px] bg-[var(--surface)] p-6 md:p-8">
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-[var(--yellow)]">
              <UserRound className="h-9 w-9" />
            </div>

            <h2 className="mt-6 text-[44px] font-black leading-[0.9] tracking-[-0.08em] md:text-[64px]">
              {driver?.firstName} {driver?.lastName}
            </h2>

            <p className="mt-4 text-sm font-bold text-[var(--text-muted)]">
              Driver account for assigned deliveries and tap-on-delivery payment
              confirmation.
            </p>

            <div className="mt-7 grid gap-3 md:grid-cols-2">
              <div className="rounded-[24px] bg-[var(--app-bg-soft)] p-5">
                <Mail className="h-6 w-6 text-[var(--olive-dark)]" />
                <p className="mt-3 truncate text-sm font-black">
                  {driver?.email}
                </p>
              </div>

              <div className="rounded-[24px] bg-[var(--app-bg-soft)] p-5">
                <Truck className="h-6 w-6 text-[var(--olive-dark)]" />
                <p className="mt-3 text-sm font-black">Delivery driver</p>
              </div>
            </div>
          </div>

          <aside className="h-fit rounded-[34px] bg-[var(--surface)] p-6 lg:sticky lg:top-28">
            <p className="text-xs font-black uppercase tracking-[0.16em] text-[var(--olive-dark)]">
              Session
            </p>

            <h2 className="mt-2 text-[38px] font-black leading-[0.9] tracking-[-0.07em]">
              End your shift safely.
            </h2>

            <p className="mt-4 text-sm font-bold leading-snug text-[var(--text-muted)]">
              Logout after completing your deliveries so another person cannot
              access assigned orders from this device.
            </p>

            <button
              onClick={handleLogout}
              className="mt-7 flex h-14 w-full items-center justify-center gap-2 rounded-full bg-[#263020] text-base font-black text-[var(--cream)]"
            >
              <LogOut className="h-5 w-5" />
              Logout
            </button>
          </aside>
        </section>
      </div>
    </DriverShell>
  );
}
