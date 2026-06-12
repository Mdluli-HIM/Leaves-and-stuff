"use client";

import Link from "next/link";
import {
  ArrowLeft,
  CreditCard,
  MapPin,
  PackageCheck,
  ReceiptText,
  Truck,
} from "lucide-react";
import { useParams } from "next/navigation";
import { CustomerShell } from "@/components/customer/customer-shell";
import { useCustomerOrder } from "@/hooks/use-customer-orders";
import { formatMoney } from "@/lib/format-money";

function statusClass(value: string) {
  if (value === "PAID" || value === "DELIVERED" || value === "COLLECTED") {
    return "bg-green-100 text-green-800";
  }

  if (
    value === "UNPAID" ||
    value === "PENDING" ||
    value === "PACKING" ||
    value === "OUT_FOR_DELIVERY"
  ) {
    return "bg-[var(--retail-gold)] text-white";
  }

  if (value === "CANCELLED" || value === "DELIVERY_FAILED") {
    return "bg-red-100 text-red-800";
  }

  return "bg-[var(--retail-charcoal)] text-white";
}

export default function OrderDetailPage() {
  const params = useParams<{ id: string }>();
  const orderId = params.id;

  const { data: order, isLoading, isError } = useCustomerOrder(orderId);

  return (
    <CustomerShell>
      <header className="mb-10 border-b border-[var(--retail-line)] pb-8">
          <Link
            href="/orders"
            className="mb-8 inline-flex items-center gap-2 text-[12px] font-black uppercase tracking-[0.14em] text-[var(--retail-muted)] transition hover:text-[var(--retail-gold)]"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to orders
          </Link>

          <p className="premium-eyebrow">Order details</p>

          <h1 className="mt-3 text-[52px] font-black leading-[0.84] tracking-[-0.09em] text-[var(--retail-black)] md:text-[88px]">
            {order?.orderNumber || "Order"}
          </h1>

          <p className="mt-5 max-w-[760px] text-base font-bold leading-snug text-[var(--retail-muted)]">
            View your order items, delivery information, payment status and
            current progress.
          </p>
        </header>

        {isLoading ? (
          <div className="space-y-5">
            <div className="h-64 animate-pulse border border-[var(--retail-line)] bg-white" />
            <div className="h-96 animate-pulse border border-[var(--retail-line)] bg-white" />
          </div>
        ) : null}

        {isError ? (
          <section className="premium-card px-6 py-20 text-center">
            <ReceiptText className="mx-auto h-10 w-10 text-[var(--retail-gold)]" />

            <h2 className="mt-6 text-[52px] font-black leading-[0.86] tracking-[-0.09em]">
              Order not found.
            </h2>

            <Link
              href="/orders"
              className="premium-button-dark mt-8 inline-flex h-14 items-center px-8 text-sm"
            >
              Back to orders
            </Link>
          </section>
        ) : null}

        {order ? (
          <>
            <section className="mb-6 grid gap-4 md:grid-cols-4">
              <article className="premium-card p-5">
                <ReceiptText className="h-6 w-6 text-[var(--retail-gold)]" />
                <p className="mt-8 text-[11px] font-black uppercase tracking-[0.16em] text-[var(--retail-muted)]">
                  Total
                </p>
                <h2 className="mt-2 text-[34px] font-black leading-none tracking-[-0.08em]">
                  {formatMoney(order.totalCents)}
                </h2>
              </article>

              <article className="premium-card p-5">
                <CreditCard className="h-6 w-6 text-[var(--retail-gold)]" />
                <p className="mt-8 text-[11px] font-black uppercase tracking-[0.16em] text-[var(--retail-muted)]">
                  Payment
                </p>
                <h2 className="mt-2 text-[26px] font-black leading-none tracking-[-0.08em]">
                  {order.paymentStatus}
                </h2>
              </article>

              <article className="premium-card p-5">
                <Truck className="h-6 w-6 text-[var(--retail-gold)]" />
                <p className="mt-8 text-[11px] font-black uppercase tracking-[0.16em] text-[var(--retail-muted)]">
                  Type
                </p>
                <h2 className="mt-2 text-[26px] font-black leading-none tracking-[-0.08em]">
                  {order.fulfillmentType}
                </h2>
              </article>

              <article className="premium-card-dark p-5">
                <PackageCheck className="h-6 w-6 text-[var(--retail-gold)]" />
                <p className="mt-8 text-[11px] font-black uppercase tracking-[0.16em] text-white/50">
                  Status
                </p>
                <h2 className="mt-2 text-[24px] font-black leading-none tracking-[-0.08em]">
                  {order.status.replaceAll("_", " ")}
                </h2>
              </article>
            </section>

            <section className="grid gap-6 xl:grid-cols-[1fr_420px]">
              <div className="space-y-6">
                <section className="premium-card p-5 md:p-7">
                  <p className="premium-eyebrow">Order progress</p>

                  <h2 className="mt-3 text-[42px] font-black leading-[0.88] tracking-[-0.08em]">
                    Current status.
                  </h2>

                  <div className="mt-6 flex flex-wrap gap-2">
                    <span
                      className={`px-3 py-1 text-[10px] font-black uppercase tracking-[0.12em] ${statusClass(
                        order.status,
                      )}`}
                    >
                      {order.status.replaceAll("_", " ")}
                    </span>

                    <span
                      className={`px-3 py-1 text-[10px] font-black uppercase tracking-[0.12em] ${statusClass(
                        order.paymentStatus,
                      )}`}
                    >
                      {order.paymentStatus}
                    </span>

                    <span className="bg-[var(--retail-charcoal)] px-3 py-1 text-[10px] font-black uppercase tracking-[0.12em] text-white">
                      {order.paymentMethod.replaceAll("_", " ")}
                    </span>
                  </div>

                  <p className="mt-5 max-w-[680px] text-sm font-bold leading-snug text-[var(--retail-muted)]">
                    You will pay using the selected payment method when your
                    delivery arrives or when collecting from the store.
                  </p>
                </section>

                <section className="premium-card p-5 md:p-7">
                  <p className="premium-eyebrow">Order items</p>

                  <div className="mt-6 space-y-3">
                    {order.items.map((item) => (
                      <div
                        key={item.id}
                        className="flex items-center justify-between gap-4 border border-[var(--retail-line)] p-4"
                      >
                        <div>
                          <h3 className="text-xl font-black tracking-[-0.06em]">
                            {item.productName}
                          </h3>

                          <p className="mt-1 text-sm font-bold text-[var(--retail-muted)]">
                            Qty {item.quantity} •{" "}
                            {formatMoney(item.unitPriceCents)}
                          </p>
                        </div>

                        <p className="text-lg font-black text-[var(--retail-gold)]">
                          {formatMoney(item.lineTotalCents)}
                        </p>
                      </div>
                    ))}
                  </div>
                </section>
              </div>

              <aside className="h-fit border border-[var(--retail-charcoal)] bg-[var(--retail-charcoal)] p-6 text-white xl:sticky xl:top-6">
                <MapPin className="h-7 w-7 text-[var(--retail-gold)]" />

                <p className="mt-8 text-[11px] font-black uppercase tracking-[0.2em] text-white/50">
                  Fulfillment details
                </p>

                <h2 className="mt-5 text-[42px] font-black leading-[0.88] tracking-[-0.08em]">
                  {order.fulfillmentType === "DELIVERY"
                    ? "Delivery address."
                    : "Pickup order."}
                </h2>

                <div className="mt-7 border-y border-white/15 py-5">
                  {order.fulfillmentType === "DELIVERY" ? (
                    <>
                      <p className="text-sm font-black leading-snug">
                        {order.deliveryAddressLine1}
                        {order.deliveryAddressLine2
                          ? `, ${order.deliveryAddressLine2}`
                          : ""}
                      </p>

                      <p className="mt-2 text-sm font-bold text-white/60">
                        {order.deliveryCity}, {order.deliveryProvince},{" "}
                        {order.deliveryPostalCode}
                      </p>

                      {order.deliveryInstructions ? (
                        <p className="mt-4 text-xs font-black uppercase tracking-[0.12em] text-[var(--retail-gold)]">
                          {order.deliveryInstructions}
                        </p>
                      ) : null}
                    </>
                  ) : (
                    <p className="text-sm font-bold text-white/60">
                      Collect your order from the store once it is marked ready.
                    </p>
                  )}
                </div>

                <div className="mt-6 space-y-3">
                  <div className="flex items-center justify-between gap-4">
                    <p className="text-sm font-bold text-white/60">Subtotal</p>
                    <p className="text-sm font-black">
                      {formatMoney(order.subtotalCents)}
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-4">
                    <p className="text-sm font-bold text-white/60">Delivery</p>
                    <p className="text-sm font-black">
                      {formatMoney(order.deliveryFeeCents)}
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-4 border-t border-white/15 pt-4">
                    <p className="text-sm font-black uppercase tracking-[0.14em] text-white/60">
                      Total
                    </p>
                    <p className="text-[30px] font-black tracking-[-0.07em] text-[var(--retail-gold)]">
                      {formatMoney(order.totalCents)}
                    </p>
                  </div>
                </div>
              </aside>
            </section>
          </>
        ) : null}
    </CustomerShell>
  );
}
