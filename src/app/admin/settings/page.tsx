"use client";

import { MapPin, Settings, Store, Truck } from "lucide-react";
import { AdminShell } from "@/components/admin/admin-shell";
import { StoreSettingsForm } from "@/components/admin/settings/store-settings-form";
import { useAdminStoreSettings } from "@/hooks/use-admin-store-settings";
import { formatMoney } from "@/lib/format-money";

export default function AdminSettingsPage() {
  const { data: store, isLoading } = useAdminStoreSettings();

  return (
    <AdminShell>
      <header className="mb-10 border-b border-[var(--retail-line)] pb-8">
        <p className="premium-eyebrow">Store configuration</p>

        <h1 className="mt-3 text-[58px] font-black leading-[0.84] tracking-[-0.09em] text-[var(--retail-black)] md:text-[96px]">
          Settings
        </h1>

        <p className="mt-5 max-w-[760px] text-base font-bold leading-snug text-[var(--retail-muted)]">
          Manage the store profile, address, delivery rules, pickup rules and
          checkout thresholds.
        </p>
      </header>

      {isLoading ? (
        <div className="space-y-6">
          <div className="h-64 animate-pulse border border-[var(--retail-line)] bg-white" />
          <div className="h-64 animate-pulse border border-[var(--retail-line)] bg-white" />
          <div className="h-64 animate-pulse border border-[var(--retail-line)] bg-white" />
        </div>
      ) : null}

      {store ? (
        <>
          <section className="mb-6 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            <article className="premium-card p-5">
              <Store className="h-6 w-6 text-[var(--retail-gold)]" />

              <p className="mt-8 text-[11px] font-black uppercase tracking-[0.16em] text-[var(--retail-muted)]">
                Store
              </p>

              <h2 className="mt-2 text-[32px] font-black leading-none tracking-[-0.08em]">
                {store.name}
              </h2>
            </article>

            <article className="premium-card p-5">
              <MapPin className="h-6 w-6 text-[var(--retail-gold)]" />

              <p className="mt-8 text-[11px] font-black uppercase tracking-[0.16em] text-[var(--retail-muted)]">
                Location
              </p>

              <h2 className="mt-2 text-[32px] font-black leading-none tracking-[-0.08em]">
                {store.city}
              </h2>

              <p className="mt-2 text-sm font-bold text-[var(--retail-muted)]">
                {store.province}
              </p>
            </article>

            <article className="premium-card p-5">
              <Truck className="h-6 w-6 text-[var(--retail-gold)]" />

              <p className="mt-8 text-[11px] font-black uppercase tracking-[0.16em] text-[var(--retail-muted)]">
                Delivery radius
              </p>

              <h2 className="mt-2 text-[48px] font-black leading-none tracking-[-0.08em]">
                {store.deliveryRadiusKm}km
              </h2>
            </article>

            <article className="premium-card-dark p-5">
              <Truck className="h-6 w-6 text-[var(--retail-gold)]" />

              <p className="mt-8 text-[11px] font-black uppercase tracking-[0.16em] text-white/50">
                Delivery fee
              </p>

              <h2 className="mt-2 text-[36px] font-black leading-none tracking-[-0.08em]">
                {formatMoney(store.deliveryFeeCents)}
              </h2>

              <p className="mt-2 text-sm font-bold text-white/50">
                {store.deliveryEnabled ? "Delivery on" : "Delivery off"}
              </p>
            </article>
          </section>

          <section className="mb-8 border border-[var(--retail-charcoal)] bg-[var(--retail-charcoal)] p-7 text-white">
            <p className="text-[11px] font-black uppercase tracking-[0.2em] text-white/50">
              Checkout configuration
            </p>

            <h2 className="mt-5 max-w-[760px] text-[50px] font-black leading-[0.88] tracking-[-0.08em]">
              Control how customers order.
            </h2>

            <p className="mt-5 max-w-[720px] text-base font-bold leading-snug text-white/60">
              These values affect delivery eligibility, checkout minimums,
              delivery fees and pickup options.
            </p>
          </section>

          <StoreSettingsForm store={store} />
        </>
      ) : null}

      {!isLoading && !store ? (
        <section className="premium-card px-6 py-20 text-center">
          <Settings className="mx-auto h-10 w-10 text-[var(--retail-gold)]" />

          <h2 className="mt-6 text-[52px] font-black leading-[0.86] tracking-[-0.09em]">
            No store settings found.
          </h2>

          <p className="mx-auto mt-4 max-w-[420px] text-sm font-bold leading-snug text-[var(--retail-muted)]">
            Seed the store in your backend first, then return to this page.
          </p>
        </section>
      ) : null}
    </AdminShell>
  );
}
