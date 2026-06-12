"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  CreditCard,
  Lock,
  MapPin,
  Store,
  Truck,
} from "lucide-react";
import { useQueryClient } from "@tanstack/react-query";
import { api } from "@/lib/api";
import { useDriverAuthStore } from "@/store/driver-auth-store";
import { AuthUser } from "@/types/auth";

type LoginResponse = {
  success: boolean;
  message: string;
  data: {
    user: AuthUser;
    accessToken: string;
  };
};

function getSafeDriverRedirect() {
  if (typeof window === "undefined") return "/driver/deliveries";

  const params = new URLSearchParams(window.location.search);
  const redirectTo = params.get("redirect");

  if (redirectTo && redirectTo.startsWith("/driver")) {
    return redirectTo;
  }

  return "/driver/deliveries";
}

export default function DriverLoginPage() {
  const router = useRouter();
  const queryClient = useQueryClient();
  const setDriverAuth = useDriverAuthStore((state) => state.setDriverAuth);

  const [email, setEmail] = useState("driver@Leaves N Stuffmed.co.za");
  const [password, setPassword] = useState("DriverPassword123!");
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

      const user = response.data.data.user;

      if (user.role !== "DRIVER") {
        setError("This account does not have driver access.");
        return;
      }

      setDriverAuth({
        driver: user,
        token: response.data.data.accessToken,
      });

      queryClient.invalidateQueries({ queryKey: ["driver-deliveries"] });

      router.push(getSafeDriverRedirect());
    } catch {
      setError("Driver login failed. Check your email and password.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main className="min-h-screen bg-[var(--retail-bg)] p-5 text-[var(--retail-black)] md:p-8">
      <section className="mx-auto grid min-h-[calc(100vh-40px)] w-full max-w-[1180px] gap-6 lg:grid-cols-[1fr_0.9fr]">
        <form
          onSubmit={handleSubmit}
          className="border border-[var(--retail-line)] bg-white p-7 md:p-10"
        >
          <Link href="/" className="inline-flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center border border-[var(--retail-line)] bg-[#efeeeb]">
              <Store className="h-6 w-6 text-[var(--retail-gold)]" />
            </div>

            <div>
              <p className="text-[10px] font-black uppercase tracking-[0.22em] text-[var(--retail-muted)]">
                Leaves N Stuff Medical
              </p>

              <p className="mt-1 text-sm font-black">Driver console</p>
            </div>
          </Link>

          <p className="premium-eyebrow mt-16">Driver sign in</p>

          <h1 className="mt-4 text-[50px] font-black leading-[0.86] tracking-[-0.09em] text-[var(--retail-black)] md:text-[82px]">
            Deliver clean.
          </h1>

          <p className="mt-5 max-w-[540px] text-sm font-bold leading-snug text-[var(--retail-muted)]">
            Login to view assigned deliveries, confirm tap payments and update
            delivery status.
          </p>

          <div className="mt-10 space-y-5">
            <label className="block">
              <span className="mb-2 block text-[10px] font-black uppercase tracking-[0.14em] text-[var(--retail-muted)]">
                Driver email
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
            {isSubmitting ? "Logging in..." : "Enter deliveries"}
            <ArrowRight className="h-4 w-4" />
          </button>
        </form>

        <aside className="border border-[var(--retail-charcoal)] bg-[var(--retail-charcoal)] p-7 text-white md:p-10">
          <div className="flex h-full flex-col justify-between gap-12">
            <div>
              <p className="text-[11px] font-black uppercase tracking-[0.22em] text-white/50">
                Handover workflow
              </p>

              <h2 className="mt-5 text-[54px] font-black leading-[0.84] tracking-[-0.09em] md:text-[86px]">
                Order. Tap. Deliver.
              </h2>

              <p className="mt-6 max-w-[520px] text-base font-bold leading-snug text-white/60">
                Drivers collect payment using the tap machine on delivery, then
                confirm the order status.
              </p>
            </div>

            <div className="grid gap-3">
              <div className="flex items-center gap-4 border border-white/15 p-4">
                <Truck className="h-5 w-5 text-[var(--retail-gold)]" />
                <p className="text-sm font-black">Assigned deliveries</p>
              </div>

              <div className="flex items-center gap-4 border border-white/15 p-4">
                <CreditCard className="h-5 w-5 text-[var(--retail-gold)]" />
                <p className="text-sm font-black">Tap payment confirmation</p>
              </div>

              <div className="flex items-center gap-4 border border-white/15 p-4">
                <MapPin className="h-5 w-5 text-[var(--retail-gold)]" />
                <p className="text-sm font-black">Delivery address details</p>
              </div>

              <div className="flex items-center gap-4 border border-white/15 p-4">
                <Lock className="h-5 w-5 text-[var(--retail-gold)]" />
                <p className="text-sm font-black">Driver-only access</p>
              </div>
            </div>
          </div>
        </aside>
      </section>
    </main>
  );
}
