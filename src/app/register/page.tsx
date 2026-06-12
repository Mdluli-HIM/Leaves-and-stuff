"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Mail, Phone, ShieldCheck, UserRound } from "lucide-react";
import { api } from "@/lib/api";
import { useAuthStore } from "@/store/auth-store";
import { CustomerShell } from "@/components/customer/customer-shell";
import { AuthUser } from "@/types/auth";

type RegisterResponse = {
  success: boolean;
  message: string;
  data: {
    user: AuthUser;
    accessToken: string;
  };
};

export default function RegisterPage() {
  const router = useRouter();
  const setAuth = useAuthStore((state) => state.setAuth);

  const [firstName, setFirstName] = useState("Marcus");
  const [lastName, setLastName] = useState("Customer");
  const [email, setEmail] = useState(
    () => `customer+${Date.now()}@test.com`,
  );
  const [phone, setPhone] = useState("+27821234567");
  const [password, setPassword] = useState("Password123");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setError("");
    setIsSubmitting(true);

    try {
      const response = await api.post<RegisterResponse>("/auth/register", {
        firstName,
        lastName,
        email,
        phone,
        password,
      });

      setAuth({
        user: response.data.data.user,
        token: response.data.data.accessToken,
      });

      router.push("/profile");
    } catch {
      setError("Registration failed. Check if the email already exists.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <CustomerShell>
      <section className="grid min-h-[calc(100vh-180px)] gap-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-stretch">
        <form
          onSubmit={handleSubmit}
          className="border border-[var(--retail-line)] bg-white p-7 md:p-10"
        >
          <p className="premium-eyebrow">Create account</p>

          <h1 className="mt-4 text-[50px] font-black leading-[0.86] tracking-[-0.09em] text-[var(--retail-black)] md:text-[76px]">
            Join the store.
          </h1>

          <p className="mt-5 max-w-[560px] text-sm font-bold leading-snug text-[var(--retail-muted)]">
            Create your customer profile for saved carts, delivery addresses,
            order tracking and faster checkout.
          </p>

          <div className="mt-10 grid gap-5 md:grid-cols-2">
            <label className="block">
              <span className="mb-2 block text-[10px] font-black uppercase tracking-[0.14em] text-[var(--retail-muted)]">
                First name
              </span>

              <input
                value={firstName}
                onChange={(event) => setFirstName(event.target.value)}
                className="premium-input-soft h-14 w-full px-4 text-sm font-bold"
                required
              />
            </label>

            <label className="block">
              <span className="mb-2 block text-[10px] font-black uppercase tracking-[0.14em] text-[var(--retail-muted)]">
                Last name
              </span>

              <input
                value={lastName}
                onChange={(event) => setLastName(event.target.value)}
                className="premium-input-soft h-14 w-full px-4 text-sm font-bold"
                required
              />
            </label>

            <label className="block md:col-span-2">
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
                Phone
              </span>

              <input
                value={phone}
                onChange={(event) => setPhone(event.target.value)}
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
            {isSubmitting ? "Creating..." : "Create account"}
            <ArrowRight className="h-4 w-4" />
          </button>

          <div className="mt-6 border-t border-[var(--retail-line)] pt-5">
            <p className="text-sm font-bold text-[var(--retail-muted)]">
              Already have an account?{" "}
              <Link
                href="/login"
                className="font-black text-[var(--retail-black)] transition hover:text-[var(--retail-gold)]"
              >
                Login
              </Link>
            </p>
          </div>
        </form>

        <aside className="border border-[var(--retail-charcoal)] bg-[var(--retail-charcoal)] p-7 text-white md:p-10">
          <div className="flex h-full flex-col justify-between gap-12">
            <div>
              <p className="text-[11px] font-black uppercase tracking-[0.22em] text-white/50">
                Customer membership
              </p>

              <h2 className="mt-5 text-[56px] font-black leading-[0.84] tracking-[-0.09em] md:text-[86px]">
                Faster orders. Cleaner checkout.
              </h2>

              <p className="mt-6 max-w-[540px] text-base font-bold leading-snug text-white/60">
                Your account keeps your profile, addresses, orders and cart
                connected across visits.
              </p>
            </div>

            <div className="grid gap-3">
              <div className="flex items-center gap-4 border border-white/15 p-4">
                <UserRound className="h-5 w-5 text-[var(--retail-gold)]" />
                <p className="text-sm font-black">Personal customer profile</p>
              </div>

              <div className="flex items-center gap-4 border border-white/15 p-4">
                <Phone className="h-5 w-5 text-[var(--retail-gold)]" />
                <p className="text-sm font-black">Delivery contact details</p>
              </div>

              <div className="flex items-center gap-4 border border-white/15 p-4">
                <Mail className="h-5 w-5 text-[var(--retail-gold)]" />
                <p className="text-sm font-black">Order notifications</p>
              </div>

              <div className="flex items-center gap-4 border border-white/15 p-4">
                <ShieldCheck className="h-5 w-5 text-[var(--retail-gold)]" />
                <p className="text-sm font-black">Private account access</p>
              </div>
            </div>
          </div>
        </aside>
      </section>
    </CustomerShell>
  );
}