"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Lock, ShieldCheck, Store, UserRound } from "lucide-react";
import { useQueryClient } from "@tanstack/react-query";
import { api } from "@/lib/api";
import { hasAdminAccess } from "@/lib/role-access";
import { useAdminAuthStore } from "@/store/admin-auth-store";
import { AuthUser } from "@/types/auth";

type LoginResponse = {
  success: boolean;
  message: string;
  data: {
    user: AuthUser;
    accessToken: string;
  };
};

function getSafeAdminRedirect() {
  if (typeof window === "undefined") {
    return "/admin/dashboard";
  }

  const params = new URLSearchParams(window.location.search);
  const redirectTo = params.get("redirect");

  if (
    redirectTo &&
    redirectTo.startsWith("/admin") &&
    !redirectTo.startsWith("/admin/login")
  ) {
    return redirectTo;
  }

  return "/admin/dashboard";
}

export default function AdminLoginPage() {
  const router = useRouter();
  const queryClient = useQueryClient();

  const setAdminAuth = useAdminAuthStore((state) => state.setAdminAuth);

  const [email, setEmail] = useState("admin@Leaves N Stuffmed.co.za");
  const [password, setPassword] = useState("AdminPassword123!");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setError("");
    setIsSubmitting(true);

    try {
      const response = await api.post<LoginResponse>("/auth/login", {
        email: email.trim().toLowerCase(),
        password,
      });

      const { user, accessToken } = response.data.data;

      if (!hasAdminAccess(user.role)) {
        setError("This account does not have admin access.");
        return;
      }

      if (user.status !== "ACTIVE") {
        setError("This admin account is currently inactive.");
        return;
      }

      setAdminAuth({
        admin: user,
        token: accessToken,
      });

      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ["admin-orders"] }),
        queryClient.invalidateQueries({ queryKey: ["admin-inventory"] }),
        queryClient.invalidateQueries({ queryKey: ["admin-drivers"] }),
        queryClient.invalidateQueries({ queryKey: ["admin-store-settings"] }),
        queryClient.invalidateQueries({ queryKey: ["admin-products"] }),
        queryClient.invalidateQueries({ queryKey: ["admin-customers"] }),
      ]);

      router.replace(getSafeAdminRedirect());
      router.refresh();
    } catch {
      setError("Admin login failed. Check your email and password.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main className="min-h-screen bg-[var(--retail-bg)] p-5 text-[var(--retail-black)] md:p-8">
      <section className="mx-auto grid min-h-[calc(100vh-40px)] w-full max-w-[1480px] gap-6 lg:grid-cols-[0.95fr_1.05fr]">
        <aside className="border border-[var(--retail-charcoal)] bg-[var(--retail-charcoal)] p-7 text-white md:p-10">
          <div className="flex h-full flex-col justify-between gap-12">
            <div>
              <Link href="/" className="inline-flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center border border-white/15">
                  <Store className="h-6 w-6 text-[var(--retail-gold)]" />
                </div>

                <div>
                  <p className="text-[10px] font-black uppercase tracking-[0.22em] text-white/45">
                    Leaves N Stuff Medical
                  </p>

                  <p className="mt-1 text-sm font-black">Admin console</p>
                </div>
              </Link>

              <h1 className="mt-16 max-w-[760px] text-[58px] font-black leading-[0.84] tracking-[-0.09em] md:text-[96px]">
                Control the store.
              </h1>

              <p className="mt-6 max-w-[560px] text-base font-bold leading-snug text-white/60">
                Manage orders, inventory, drivers, payments, customers and
                delivery rules from one premium dashboard.
              </p>
            </div>

            <div className="grid gap-3 md:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
              <div className="border border-white/15 p-4">
                <ShieldCheck className="h-5 w-5 text-[var(--retail-gold)]" />

                <p className="mt-4 text-xs font-black uppercase tracking-[0.12em] text-white/50">
                  Protected
                </p>
              </div>

              <div className="border border-white/15 p-4">
                <Lock className="h-5 w-5 text-[var(--retail-gold)]" />

                <p className="mt-4 text-xs font-black uppercase tracking-[0.12em] text-white/50">
                  Admin only
                </p>
              </div>

              <div className="border border-white/15 p-4">
                <UserRound className="h-5 w-5 text-[var(--retail-gold)]" />

                <p className="mt-4 text-xs font-black uppercase tracking-[0.12em] text-white/50">
                  Staff access
                </p>
              </div>
            </div>
          </div>
        </aside>

        <form
          onSubmit={handleSubmit}
          className="border border-[var(--retail-line)] bg-white p-7 md:p-10"
        >
          <p className="premium-eyebrow">Admin sign in</p>

          <h2 className="mt-4 text-[50px] font-black leading-[0.86] tracking-[-0.09em] text-[var(--retail-black)] md:text-[82px]">
            Login.
          </h2>

          <p className="mt-5 max-w-[520px] text-sm font-bold leading-snug text-[var(--retail-muted)]">
            Use your admin credentials to access the store control centre.
          </p>

          <div className="mt-10 space-y-5">
            <label className="block">
              <span className="mb-2 block text-[10px] font-black uppercase tracking-[0.14em] text-[var(--retail-muted)]">
                Admin email
              </span>

              <input
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                type="email"
                autoComplete="email"
                className="premium-input-soft h-14 w-full px-4 text-sm font-bold"
                required
              />
            </label>

            <label className="block">
              <span className="mb-2 block text-[10px] font-black uppercase tracking-[0.14em] text-[var(--retail-muted)]">
                Password
              </span>

              <input
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                type="password"
                autoComplete="current-password"
                className="premium-input-soft h-14 w-full px-4 text-sm font-bold"
                required
              />
            </label>
          </div>

          {error ? (
            <p className="mt-5 border border-red-200 bg-red-50 px-4 py-3 text-sm font-bold text-red-700">
              {error}
            </p>
          ) : null}

          <button
            type="submit"
            disabled={isSubmitting}
            className="premium-button-dark mt-7 flex h-14 w-full items-center justify-center gap-2 text-sm disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isSubmitting ? "Logging in..." : "Enter admin"}

            <ArrowRight className="h-4 w-4" />
          </button>
        </form>
      </section>
    </main>
  );
}
