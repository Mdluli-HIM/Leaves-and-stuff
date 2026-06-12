"use client";

import Link from "next/link";
import {
  CreditCard,
  PackageCheck,
  ReceiptText,
  ShoppingBag,
  Truck,
} from "lucide-react";
import { AdminShell } from "@/components/admin/admin-shell";
import { useAdminOrders } from "@/hooks/use-admin-orders";
import { formatMoney } from "@/lib/format-money";

export default function AdminDashboardPage() {
  const { data: orders = [], isLoading } = useAdminOrders();

  const totalRevenue = orders
    .filter((order) => order.paymentStatus === "PAID")
    .reduce((sum, order) => sum + order.totalCents, 0);

  const unpaidOrders = orders.filter(
    (order) => order.paymentStatus === "UNPAID",
  );

  const pendingOrders = orders.filter((order) =>
    ["PENDING", "CONFIRMED", "PACKING"].includes(order.status),
  );

  const activeDeliveries = orders.filter((order) =>
    ["OUT_FOR_DELIVERY"].includes(order.status),
  );

  const recentOrders = orders.slice(0, 5);

  return (
    <AdminShell>
      <header className="mb-10 border-b border-[var(--retail-line)] pb-8">
        <p className="premium-eyebrow">Store overview</p>

        <h1 className="mt-3 text-[58px] font-black leading-[0.84] tracking-[-0.09em] text-[var(--retail-black)] md:text-[96px]">
          Dashboard
        </h1>

        <p className="mt-5 max-w-[760px] text-base font-bold leading-snug text-[var(--retail-muted)]">
          Manage orders, payments, delivery operations and stock from one
          premium control centre.
        </p>
      </header>

      <section className="mb-6 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <article className="premium-card p-5">
          <ReceiptText className="h-6 w-6 text-[var(--retail-gold)]" />
          <p className="mt-8 text-[11px] font-black uppercase tracking-[0.16em] text-[var(--retail-muted)]">
            Orders
          </p>
          <h2 className="mt-2 text-[48px] font-black leading-none tracking-[-0.08em]">
            {isLoading ? "—" : orders.length}
          </h2>
        </article>

        <article className="premium-card p-5">
          <CreditCard className="h-6 w-6 text-[var(--retail-gold)]" />
          <p className="mt-8 text-[11px] font-black uppercase tracking-[0.16em] text-[var(--retail-muted)]">
            Paid revenue
          </p>
          <h2 className="mt-2 text-[38px] font-black leading-none tracking-[-0.08em]">
            {isLoading ? "—" : formatMoney(totalRevenue)}
          </h2>
        </article>

        <article className="premium-card p-5">
          <PackageCheck className="h-6 w-6 text-[var(--retail-gold)]" />
          <p className="mt-8 text-[11px] font-black uppercase tracking-[0.16em] text-[var(--retail-muted)]">
            Pending
          </p>
          <h2 className="mt-2 text-[48px] font-black leading-none tracking-[-0.08em]">
            {isLoading ? "—" : pendingOrders.length}
          </h2>
        </article>

        <article className="premium-card-dark p-5">
          <Truck className="h-6 w-6 text-[var(--retail-gold)]" />
          <p className="mt-8 text-[11px] font-black uppercase tracking-[0.16em] text-white/50">
            Deliveries
          </p>
          <h2 className="mt-2 text-[48px] font-black leading-none tracking-[-0.08em]">
            {isLoading ? "—" : activeDeliveries.length}
          </h2>
        </article>
      </section>

      <section className="mb-6 grid gap-4 lg:grid-cols-[1fr_0.85fr]">
        <article className="premium-card p-8">
          <CreditCard className="h-8 w-8 text-[var(--retail-gold)]" />

          <h2 className="mt-10 text-[50px] font-black leading-[0.88] tracking-[-0.08em]">
            {unpaidOrders.length} unpaid orders.
          </h2>

          <p className="mt-5 max-w-[560px] text-base font-bold leading-snug text-[var(--retail-muted)]">
            These are mainly tap-on-delivery or pickup orders waiting for
            payment confirmation.
          </p>

          <Link
            href="/admin/payments"
            className="premium-button-dark mt-8 inline-flex h-14 items-center px-6 text-sm"
          >
            Review payments
          </Link>
        </article>

        <article className="premium-card-dark p-8">
          <p className="text-[11px] font-black uppercase tracking-[0.2em] text-white/50">
            Admin workflow
          </p>

          <h2 className="mt-6 text-[48px] font-black leading-[0.88] tracking-[-0.08em]">
            Confirm, pack, assign, deliver.
          </h2>

          <p className="mt-6 text-base font-bold leading-snug text-white/65">
            The real flow: order received, store confirms, driver collects
            payment, order delivered.
          </p>
        </article>
      </section>

      <section>
        <div className="mb-5 flex items-end justify-between gap-4">
          <div>
            <p className="premium-eyebrow">Recent activity</p>
            <h2 className="mt-2 text-[44px] font-black leading-none tracking-[-0.08em]">
              Recent orders
            </h2>
          </div>

          <Link
            href="/admin/orders"
            className="text-[12px] font-black uppercase tracking-[0.12em] text-[var(--retail-black)] transition hover:text-[var(--retail-gold)]"
          >
            View all
          </Link>
        </div>

        <div className="space-y-3">
          {recentOrders.map((order) => (
            <Link
              key={order.id}
              href={`/admin/orders/${order.id}`}
              className="grid gap-4 border border-[var(--retail-line)] bg-white p-5 transition hover:border-[var(--retail-black)] md:grid-cols-[1fr_auto]"
            >
              <div>
                <div className="flex flex-wrap gap-2">
                  <span className="bg-[var(--retail-gold)] px-2 py-1 text-[10px] font-black uppercase tracking-[0.1em] text-white">
                    {order.paymentStatus}
                  </span>

                  <span className="bg-[var(--retail-charcoal)] px-2 py-1 text-[10px] font-black uppercase tracking-[0.1em] text-white">
                    {order.status.replaceAll("_", " ")}
                  </span>
                </div>

                <h3 className="mt-4 text-[28px] font-black leading-none tracking-[-0.07em]">
                  {order.orderNumber}
                </h3>

                <p className="mt-2 text-sm font-bold text-[var(--retail-muted)]">
                  {order.customerName} • {order.fulfillmentType}
                </p>
              </div>

              <div className="flex items-center gap-3">
                <ShoppingBag className="h-5 w-5 text-[var(--retail-gold)]" />
                <p className="text-xl font-black">
                  {formatMoney(order.totalCents)}
                </p>
              </div>
            </Link>
          ))}

          {!isLoading && recentOrders.length === 0 ? (
            <div className="premium-card px-6 py-14 text-center">
              <h3 className="text-[40px] font-black leading-none tracking-[-0.08em]">
                No orders yet.
              </h3>
              <p className="mt-3 text-sm font-bold text-[var(--retail-muted)]">
                Customer orders will appear here.
              </p>
            </div>
          ) : null}
        </div>
      </section>
    </AdminShell>
  );
}
