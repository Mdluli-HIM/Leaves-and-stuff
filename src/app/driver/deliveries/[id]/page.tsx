"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import {
  ArrowLeft,
  CheckCircle2,
  CreditCard,
  MapPin,
  Phone,
  Truck,
  XCircle,
} from "lucide-react";
import { useState } from "react";
import { DriverShell } from "@/components/driver/driver-shell";
import { DriverStatusPill } from "@/components/driver/driver-status-pill";
import { formatMoney } from "@/lib/format-money";
import {
  useConfirmDriverPayment,
  useDriverDelivery,
  useMarkDelivered,
  useMarkDeliveryFailed,
  useMarkOutForDelivery,
} from "@/hooks/use-driver-deliveries";
import { OrderItem } from "@/types/order";
import { useDriverAuthStore } from "@/store/driver-auth-store";

export default function DriverDeliveryDetailPage() {
  const params = useParams<{ id: string }>();
  const orderId = params.id;

  const isDriverAuthenticated = useDriverAuthStore(
    (state) => state.isDriverAuthenticated,
  );

  const { data: delivery, isLoading, isError } = useDriverDelivery(orderId);

  const outForDelivery = useMarkOutForDelivery();
  const confirmPayment = useConfirmDriverPayment();
  const markDelivered = useMarkDelivered();
  const markFailed = useMarkDeliveryFailed();

  const [driverNote, setDriverNote] = useState("");
  const [failedReason, setFailedReason] = useState(
    "Customer was not available at the delivery address.",
  );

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
          <Link
            href="/driver/deliveries"
            className="mb-5 inline-flex h-11 w-11 items-center justify-center rounded-full bg-[var(--surface)] text-[var(--text-main)] shadow-sm"
          >
            <ArrowLeft className="h-5 w-5" />
          </Link>

          <p className="text-[11px] font-black uppercase tracking-[0.16em] text-[var(--olive-dark)]">
            Delivery detail
          </p>

          <h1 className="mt-1 text-[42px] font-black leading-none tracking-[-0.08em] text-[var(--text-main)] md:text-[72px]">
            {delivery?.orderNumber || "Delivery"}
          </h1>
        </header>

        {isLoading ? (
          <div className="grid gap-6 lg:grid-cols-[1fr_420px]">
            <div className="h-96 animate-pulse rounded-[34px] bg-white/50" />
            <div className="h-96 animate-pulse rounded-[34px] bg-white/50" />
          </div>
        ) : null}

        {isError ? (
          <section className="rounded-[34px] bg-[var(--surface)] px-6 py-14 text-center">
            <h2 className="text-[42px] font-black leading-[0.9] tracking-[-0.08em]">
              Delivery not found.
            </h2>
          </section>
        ) : null}

        {delivery ? (
          <section className="grid gap-6 lg:grid-cols-[1fr_420px]">
            <div className="space-y-6">
              <section className="rounded-[34px] bg-[var(--surface)] p-6">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <DriverStatusPill status={delivery.status} />

                    <h2 className="mt-4 text-[38px] font-black leading-[0.9] tracking-[-0.07em]">
                      {delivery.customerName}
                    </h2>

                    <p className="mt-3 text-sm font-bold text-[var(--text-muted)]">
                      {delivery.customerEmail}
                    </p>
                  </div>

                  <a
                    href={`tel:${delivery.customerPhone}`}
                    className="flex h-12 items-center gap-2 rounded-full bg-[var(--yellow)] px-5 text-sm font-black"
                  >
                    <Phone className="h-4 w-4" />
                    Call
                  </a>
                </div>

                <div className="mt-7 grid gap-3 md:grid-cols-2">
                  <div className="rounded-[24px] bg-[var(--app-bg-soft)] p-5">
                    <MapPin className="h-6 w-6 text-[var(--olive-dark)]" />
                    <h3 className="mt-4 text-xl font-black tracking-[-0.05em]">
                      Address
                    </h3>
                    <p className="mt-2 text-sm font-bold leading-snug text-[var(--text-muted)]">
                      {delivery.deliveryAddressLine1}
                      {delivery.deliveryAddressLine2
                        ? `, ${delivery.deliveryAddressLine2}`
                        : ""}
                      , {delivery.deliveryCity}, {delivery.deliveryProvince}
                    </p>

                    {delivery.deliveryInstructions ? (
                      <p className="mt-3 text-xs font-black uppercase tracking-[0.1em] text-[var(--olive-dark)]">
                        {delivery.deliveryInstructions}
                      </p>
                    ) : null}
                  </div>

                  <div className="rounded-[24px] bg-[var(--yellow)] p-5">
                    <CreditCard className="h-6 w-6" />
                    <h3 className="mt-4 text-xl font-black tracking-[-0.05em]">
                      Amount to collect
                    </h3>
                    <p className="mt-2 text-3xl font-black tracking-[-0.06em]">
                      {formatMoney(delivery.totalCents)}
                    </p>
                    <p className="mt-2 text-xs font-black uppercase tracking-[0.1em] opacity-70">
                      {delivery.paymentStatus} •{" "}
                      {delivery.paymentMethod.replaceAll("_", " ")}
                    </p>
                  </div>
                </div>
              </section>

              <section className="rounded-[34px] bg-[var(--surface)] p-6">
                <p className="text-xs font-black uppercase tracking-[0.16em] text-[var(--olive-dark)]">
                  Items
                </p>

                <div className="mt-5 space-y-3">
                  {delivery.items.map((item: OrderItem) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between gap-4 rounded-[22px] bg-[var(--app-bg-soft)] p-4"
                    >
                      <div>
                        <h3 className="text-lg font-black tracking-[-0.04em]">
                          {item.productName}
                        </h3>

                        <p className="text-sm font-bold text-[var(--text-muted)]">
                          Qty {item.quantity} •{" "}
                          {formatMoney(item.unitPriceCents)}
                        </p>
                      </div>

                      <p className="text-base font-black">
                        {formatMoney(item.lineTotalCents)}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            </div>

            <aside className="h-fit rounded-[34px] bg-[var(--surface)] p-6 lg:sticky lg:top-28">
              <p className="text-xs font-black uppercase tracking-[0.16em] text-[var(--olive-dark)]">
                Driver actions
              </p>

              <h2 className="mt-2 text-[38px] font-black leading-[0.9] tracking-[-0.07em]">
                Complete the delivery.
              </h2>

              <label className="mt-6 block">
                <span className="mb-2 block text-xs font-black uppercase tracking-[0.12em] text-[var(--olive-dark)]">
                  Driver note
                </span>

                <input
                  value={driverNote}
                  onChange={(event) => setDriverNote(event.target.value)}
                  placeholder="Example: Customer paid by tap."
                  className="h-14 w-full rounded-[18px] bg-[var(--app-bg-soft)] px-4 text-sm font-bold outline-none"
                />
              </label>

              <div className="mt-5 space-y-3">
                <button
                  onClick={() =>
                    outForDelivery.mutate({
                      orderId: delivery.id,
                      note: driverNote || "Driver started delivery.",
                    })
                  }
                  disabled={
                    outForDelivery.isPending ||
                    delivery.status === "OUT_FOR_DELIVERY" ||
                    delivery.status === "DELIVERED"
                  }
                  className="flex h-14 w-full items-center justify-center gap-2 rounded-full bg-[#263020] text-base font-black text-[var(--cream)] disabled:opacity-40"
                >
                  <Truck className="h-5 w-5" />
                  {outForDelivery.isPending
                    ? "Starting..."
                    : "Mark out for delivery"}
                </button>

                <button
                  onClick={() =>
                    confirmPayment.mutate({
                      orderId: delivery.id,
                      method: "TAP_ON_DELIVERY",
                      reference: `DRIVER-TAP-${delivery.orderNumber}`,
                      note:
                        driverNote || "Customer tapped card on driver machine.",
                    })
                  }
                  disabled={
                    confirmPayment.isPending ||
                    delivery.paymentStatus === "PAID" ||
                    delivery.status === "DELIVERED"
                  }
                  className="flex h-14 w-full items-center justify-center gap-2 rounded-full bg-[var(--yellow)] text-base font-black text-[var(--text-main)] disabled:opacity-40"
                >
                  <CreditCard className="h-5 w-5" />
                  {confirmPayment.isPending
                    ? "Confirming..."
                    : "Confirm tap payment"}
                </button>

                <button
                  onClick={() =>
                    markDelivered.mutate({
                      orderId: delivery.id,
                      note: driverNote || "Order delivered to customer.",
                    })
                  }
                  disabled={
                    markDelivered.isPending ||
                    delivery.status === "DELIVERED" ||
                    delivery.paymentStatus !== "PAID"
                  }
                  className="flex h-14 w-full items-center justify-center gap-2 rounded-full bg-green-600 text-base font-black text-white disabled:opacity-40"
                >
                  <CheckCircle2 className="h-5 w-5" />
                  {markDelivered.isPending ? "Saving..." : "Mark delivered"}
                </button>
              </div>

              <div className="mt-7 rounded-[26px] bg-red-50 p-4">
                <p className="text-xs font-black uppercase tracking-[0.12em] text-red-700">
                  Failed delivery
                </p>

                <textarea
                  value={failedReason}
                  onChange={(event) => setFailedReason(event.target.value)}
                  className="mt-3 min-h-24 w-full rounded-[18px] bg-white px-4 py-3 text-sm font-bold text-red-900 outline-none"
                />

                <button
                  onClick={() =>
                    markFailed.mutate({
                      orderId: delivery.id,
                      reason: failedReason,
                      note: driverNote,
                    })
                  }
                  disabled={
                    markFailed.isPending ||
                    delivery.status === "DELIVERED" ||
                    delivery.status === "DELIVERY_FAILED"
                  }
                  className="mt-3 flex h-12 w-full items-center justify-center gap-2 rounded-full bg-red-600 text-sm font-black text-white disabled:opacity-40"
                >
                  <XCircle className="h-4 w-4" />
                  {markFailed.isPending ? "Saving..." : "Mark failed"}
                </button>
              </div>
            </aside>
          </section>
        ) : null}
      </div>
    </DriverShell>
  );
}
