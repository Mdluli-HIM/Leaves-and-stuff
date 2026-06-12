"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Lock, Mail, ShoppingBag } from "lucide-react";
import { useQueryClient } from "@tanstack/react-query";
import { api } from "@/lib/api";
import { useAuthStore } from "@/store/auth-store";
import { CustomerShell } from "@/components/customer/customer-shell";
import { AuthUser } from "@/types/auth";

type LoginResponse = {
  success: boolean;
  message: string;
  data: {
    user: AuthUser;
    accessToken: string;
  };
};

function getSafeCustomerRedirect() {
  if (typeof window === "undefined") {
    return "/";
  }

  const params = new URLSearchParams(window.location.search);
  const redirectTo = params.get("redirect");

  if (
    redirectTo &&
    redirectTo.startsWith("/") &&
    !redirectTo.startsWith("/admin") &&
    !redirectTo.startsWith("/driver")
  ) {
    return redirectTo;
  }

  return "/";
}

export default function LoginPage() {
  const router = useRouter();
  const queryClient = useQueryClient();
  const setAuth = useAuthStore((state) => state.setAuth);

  const [email, setEmail] = useState("customer@test.com");
  const [password, setPassword] = useState("Password123");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setError("");
    setIsSubmitting(true);

    try {
      const response = await api.post<LoginResponse>("/auth/login", {
        email,
        password,
      });

      setAuth({
        user: response.data.data.user,
        token: response.data.data.accessToken,
      });

      queryClient.invalidateQueries({ queryKey: ["cart"] });
      queryClient.invalidateQueries({ queryKey: ["account-profile"] });
      queryClient.invalidateQueries({ queryKey: ["account-addresses"] });
      queryClient.invalidateQueries({ queryKey: ["customer-orders"] });

      router.push(getSafeCustomerRedirect());
    } catch {
      setError("Login failed. Check your email and password.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <CustomerShell>
      <section className="grid min-h-[calc(100vh-180px)] gap-6 lg:grid-cols-[0.95fr_1.05fr] lg:items-stretch">
        <aside className="border border-[var(--retail-charcoal)] bg-[var(--retail-charcoal)] p-7 text-white md:p-10">
          <div className="flex h-full flex-col justify-between gap-12">
            <div>
              <p className="text-[11px] font-black uppercase tracking-[0.22em] text-white/50">
                Customer access
              </p>

              <h1 className="mt-5 max-w-[760px] text-[58px] font-black leading-[0.84] tracking-[-0.09em] md:text-[92px]">
                Welcome back.
              </h1>

              <p className="mt-6 max-w-[540px] text-base font-bold leading-snug text-white/60">
                Login to continue shopping, view your saved cart, track orders
                and manage your delivery addresses.
              </p>
            </div>

            <div className="grid gap-3 md:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
              <div className="border border-white/15 p-4">
                <ShoppingBag className="h-5 w-5 text-[var(--retail-gold)]" />
                <p className="mt-4 text-xs font-black uppercase tracking-[0.12em] text-white/50">
                  Saved cart
                </p>
              </div>

              <div className="border border-white/15 p-4">
                <Lock className="h-5 w-5 text-[var(--retail-gold)]" />
                <p className="mt-4 text-xs font-black uppercase tracking-[0.12em] text-white/50">
                  Secure account
                </p>
              </div>

              <div className="border border-white/15 p-4">
                <Mail className="h-5 w-5 text-[var(--retail-gold)]" />
                <p className="mt-4 text-xs font-black uppercase tracking-[0.12em] text-white/50">
                  Order updates
                </p>
              </div>
            </div>
          </div>
        </aside>

        <form
          onSubmit={handleSubmit}
          className="border border-[var(--retail-line)] bg-white p-7 md:p-10"
        >
          <p className="premium-eyebrow">Sign in</p>

          <h2 className="mt-4 text-[50px] font-black leading-[0.86] tracking-[-0.09em] text-[var(--retail-black)] md:text-[76px]">
            Login.
          </h2>

          <p className="mt-5 max-w-[520px] text-sm font-bold leading-snug text-[var(--retail-muted)]">
            Use your customer account to access your cart, checkout and order
            history.
          </p>

          <div className="mt-10 space-y-5">
            <label className="block">
              <span className="mb-2 block text-[10px] font-black uppercase tracking-[0.14em] text-[var(--retail-muted)]">
                Email address
              </span>

              <input
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                type="email"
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
            disabled={isSubmitting}
            className="premium-button-dark mt-7 flex h-14 w-full items-center justify-center gap-2 text-sm disabled:opacity-50"
          >
            {isSubmitting ? "Logging in..." : "Login"}
            <ArrowRight className="h-4 w-4" />
          </button>

          <div className="mt-6 border-t border-[var(--retail-line)] pt-5">
            <p className="text-sm font-bold text-[var(--retail-muted)]">
              New customer?{" "}
              <Link
                href="/register"
                className="font-black text-[var(--retail-black)] transition hover:text-[var(--retail-gold)]"
              >
                Create an account
              </Link>
            </p>
          </div>
        </form>
      </section>
    </CustomerShell>
  );
}
