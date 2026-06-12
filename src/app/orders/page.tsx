"use client";

import Link from "next/link";
import {
  ArrowLeft,
  PackageCheck,
  ReceiptText,
  ShoppingBag,
  Truck,
} from "lucide-react";
import { CustomerShell } from "@/components/customer/customer-shell";
import { useCustomerOrders } from "@/hooks/use-customer-orders";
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

export default function OrdersPage() {
  const { data: orders = [], isLoading } = useCustomerOrders();

  const activeOrders = orders.filter((order) =>
    ["PENDING", "CONFIRMED", "PACKING", "OUT_FOR_DELIVERY"].includes(
      order.status,
    ),
  );

  const paidOrders = orders.filter((order) => order.paymentStatus === "PAID");

  return (
    <CustomerShell>
      <header className="mb-10 border-b border-[var(--retail-line)] pb-8">
          <Link
            href="/shop"
            className="mb-8 inline-flex items-center gap-2 text-[12px] font-black uppercase tracking-[0.14em] text-[var(--retail-muted)] transition hover:text-[var(--retail-gold)]"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to shop
          </Link>

          <p className="premium-eyebrow">Customer orders</p>

          <h1 className="mt-3 text-[58px] font-black leading-[0.84] tracking-[-0.09em] text-[var(--retail-black)] md:text-[96px]">
            Orders
          </h1>

          <p className="mt-5 max-w-[760px] text-base font-bold leading-snug text-[var(--retail-muted)]">
            Track your order status, payment status and delivery progress.
          </p>
        </header>

        <section className="mb-6 grid gap-4 md:grid-cols-3">
          <article className="premium-card p-5">
            <ReceiptText className="h-6 w-6 text-[var(--retail-gold)]" />
            <p className="mt-8 text-[11px] font-black uppercase tracking-[0.16em] text-[var(--retail-muted)]">
              Total orders
            </p>
            <h2 className="mt-2 text-[48px] font-black leading-none tracking-[-0.08em]">
              {isLoading ? "—" : orders.length}
            </h2>
          </article>

          <article className="premium-card p-5">
            <PackageCheck className="h-6 w-6 text-[var(--retail-gold)]" />
            <p className="mt-8 text-[11px] font-black uppercase tracking-[0.16em] text-[var(--retail-muted)]">
              Active
            </p>
            <h2 className="mt-2 text-[48px] font-black leading-none tracking-[-0.08em]">
              {isLoading ? "—" : activeOrders.length}
            </h2>
          </article>

          <article className="premium-card-dark p-5">
            <Truck className="h-6 w-6 text-[var(--retail-gold)]" />
            <p className="mt-8 text-[11px] font-black uppercase tracking-[0.16em] text-white/50">
              Paid
            </p>
            <h2 className="mt-2 text-[48px] font-black leading-none tracking-[-0.08em]">
              {isLoading ? "—" : paidOrders.length}
            </h2>
          </article>
        </section>

        {isLoading ? (
          <section className="space-y-4">
            {[0, 1, 2].map((item) => (
              <div
                key={item}
                className="h-52 animate-pulse border border-[var(--retail-line)] bg-white"
              />
            ))}
          </section>
        ) : null}

        {!isLoading && orders.length > 0 ? (
          <section className="space-y-4">
            {orders.map((order) => (
              <Link
                key={order.id}
                href={`/orders/${order.id}`}
                className="grid gap-5 border border-[var(--retail-line)] bg-white p-5 transition hover:border-[var(--retail-black)] xl:grid-cols-[1fr_auto]"
              >
                <div>
                  <div className="flex flex-wrap gap-2">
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
                      {order.fulfillmentType}
                    </span>
                  </div>

                  <h2 className="mt-5 text-[38px] font-black leading-none tracking-[-0.08em]">
                    {order.orderNumber}
                  </h2>

                  <p className="mt-3 text-sm font-bold text-[var(--retail-muted)]">
                    {new Date(order.createdAt).toLocaleString()}
                  </p>
                </div>

                <div className="flex items-end justify-between gap-8 xl:flex-col xl:items-end">
                  <p className="text-[30px] font-black leading-none tracking-[-0.07em] text-[var(--retail-gold)]">
                    {formatMoney(order.totalCents)}
                  </p>

                  <span className="text-[12px] font-black uppercase tracking-[0.12em] text-[var(--retail-black)]">
                    View details
                  </span>
                </div>
              </Link>
            ))}
          </section>
        ) : null}

        {!isLoading && orders.length === 0 ? (
          <section className="premium-card px-6 py-20 text-center">
            <ShoppingBag className="mx-auto h-10 w-10 text-[var(--retail-gold)]" />

            <h2 className="mt-6 text-[52px] font-black leading-[0.86] tracking-[-0.09em]">
              No orders yet.
            </h2>

            <p className="mx-auto mt-4 max-w-[420px] text-sm font-bold leading-snug text-[var(--retail-muted)]">
              Your orders will appear here once you checkout.
            </p>

            <Link
              href="/shop"
              className="premium-button-dark mt-8 inline-flex h-14 items-center px-8 text-sm"
            >
              Shop products
            </Link>
          </section>
        ) : null}
    </CustomerShell>
  );
}
