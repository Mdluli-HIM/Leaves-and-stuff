"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import {
  ArrowLeft,
  CreditCard,
  MapPin,
  PackageCheck,
  ReceiptText,
  ShoppingBag,
  Truck,
  UserRound,
} from "lucide-react";
import { AdminShell } from "@/components/admin/admin-shell";
import { AssignDriverPanel } from "@/components/admin/drivers/assign-driver-panel";
import { useAdminOrders } from "@/hooks/use-admin-orders";
import { formatMoney } from "@/lib/format-money";
import { formatStatusLabel, getPremiumStatusClass } from "@/lib/premium-status";
import { AdminOrderActionPanel } from "@/components/admin/orders/admin-order-action-panel";

export default function AdminOrderDetailPage() {
  const params = useParams<{ id: string }>();
  const orderId = params.id;

  const { data: orders = [], isLoading } = useAdminOrders();

  const order = orders.find((item) => item.id === orderId);

  return (
    <AdminShell>
      <header className="mb-10 border-b border-[var(--retail-line)] pb-8">
        <Link
          href="/admin/orders"
          className="mb-8 inline-flex items-center gap-2 text-[12px] font-black uppercase tracking-[0.14em] text-[var(--retail-muted)] transition hover:text-[var(--retail-gold)]"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to orders
        </Link>

        <p className="premium-eyebrow">Order detail</p>

        <h1 className="mt-3 text-[52px] font-black leading-[0.84] tracking-[-0.09em] text-[var(--retail-black)] md:text-[88px]">
          {order?.orderNumber || "Order"}
        </h1>

        <p className="mt-5 max-w-[760px] text-base font-bold leading-snug text-[var(--retail-muted)]">
          Review customer details, items, payment status, fulfillment details
          and delivery assignment.
        </p>
      </header>

      {isLoading ? (
        <div className="space-y-5">
          <div className="h-64 animate-pulse border border-[var(--retail-line)] bg-white" />
          <div className="h-96 animate-pulse border border-[var(--retail-line)] bg-white" />
        </div>
      ) : null}

      {!isLoading && !order ? (
        <section className="premium-card px-6 py-20 text-center">
          <ReceiptText className="mx-auto h-10 w-10 text-[var(--retail-gold)]" />

          <h2 className="mt-6 text-[52px] font-black leading-[0.86] tracking-[-0.09em]">
            Order not found.
          </h2>

          <p className="mx-auto mt-4 max-w-[420px] text-sm font-bold leading-snug text-[var(--retail-muted)]">
            The order may no longer exist or your order list has not refreshed.
          </p>

          <Link
            href="/admin/orders"
            className="premium-button-dark mt-8 inline-flex h-14 items-center px-8 text-sm"
          >
            View orders
          </Link>
        </section>
      ) : null}

      {order ? (
        <>
          <section className="mb-6 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            <article className="premium-card p-5">
              <ReceiptText className="h-6 w-6 text-[var(--retail-gold)]" />
              <p className="mt-8 text-[11px] font-black uppercase tracking-[0.16em] text-[var(--retail-muted)]">
                Order total
              </p>
              <h2 className="mt-2 text-[36px] font-black leading-none tracking-[-0.08em]">
                {formatMoney(order.totalCents)}
              </h2>
            </article>

            <article className="premium-card p-5">
              <CreditCard className="h-6 w-6 text-[var(--retail-gold)]" />
              <p className="mt-8 text-[11px] font-black uppercase tracking-[0.16em] text-[var(--retail-muted)]">
                Payment
              </p>
              <h2 className="mt-2 text-[28px] font-black leading-none tracking-[-0.08em]">
                {formatStatusLabel(order.paymentStatus)}
              </h2>
            </article>

            <article className="premium-card p-5">
              <Truck className="h-6 w-6 text-[var(--retail-gold)]" />
              <p className="mt-8 text-[11px] font-black uppercase tracking-[0.16em] text-[var(--retail-muted)]">
                Fulfillment
              </p>
              <h2 className="mt-2 text-[28px] font-black leading-none tracking-[-0.08em]">
                {formatStatusLabel(order.fulfillmentType)}
              </h2>
            </article>

            <article className="premium-card-dark p-5">
              <PackageCheck className="h-6 w-6 text-[var(--retail-gold)]" />
              <p className="mt-8 text-[11px] font-black uppercase tracking-[0.16em] text-white/50">
                Status
              </p>
              <h2 className="mt-2 text-[24px] font-black leading-none tracking-[-0.08em]">
                {formatStatusLabel(order.status)}
              </h2>
            </article>
          </section>

          <section className="grid gap-6 xl:grid-cols-[1fr_430px]">
            <div className="space-y-6">
              <section className="premium-card p-5 md:p-7">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center border border-[var(--retail-line)] bg-[#efeeeb]">
                    <UserRound className="h-6 w-6 text-[var(--retail-gold)]" />
                  </div>

                  <div>
                    <p className="premium-eyebrow">Customer</p>

                    <h2 className="mt-3 text-[42px] font-black leading-[0.88] tracking-[-0.08em]">
                      {order.customerName}
                    </h2>

                    <p className="mt-4 text-sm font-bold leading-snug text-[var(--retail-muted)]">
                      {order.customerPhone} • {order.customerEmail}
                    </p>
                  </div>
                </div>
              </section>

              <section className="premium-card p-5 md:p-7">
                <p className="premium-eyebrow">Order status</p>

                <h2 className="mt-3 text-[42px] font-black leading-[0.88] tracking-[-0.08em]">
                  Current workflow.
                </h2>

                <div className="mt-6 flex flex-wrap gap-2">
                  <span
                    className={`premium-badge ${getPremiumStatusClass(
                      order.status,
                    )}`}
                  >
                    {formatStatusLabel(order.status)}
                  </span>

                  <span
                    className={`premium-badge ${getPremiumStatusClass(
                      order.paymentStatus,
                    )}`}
                  >
                    {formatStatusLabel(order.paymentStatus)}
                  </span>

                  <span className="premium-badge bg-[var(--retail-charcoal)] text-white">
                    {formatStatusLabel(order.paymentMethod)}
                  </span>
                </div>

                <p className="mt-5 max-w-[680px] text-sm font-bold leading-snug text-[var(--retail-muted)]">
                  This order is paid using the selected handover payment method.
                  Admin or driver confirms payment when the customer pays.
                </p>
              </section>

              <section className="premium-card p-5 md:p-7">
                <div className="mb-6 flex items-end justify-between gap-4">
                  <div>
                    <p className="premium-eyebrow">Items</p>
                    <h2 className="mt-3 text-[42px] font-black leading-[0.88] tracking-[-0.08em]">
                      Order basket.
                    </h2>
                  </div>

                  <ShoppingBag className="h-7 w-7 text-[var(--retail-gold)]" />
                </div>

                <div className="space-y-3">
                  {order.items.map((item) => (
                    <article
                      key={item.id}
                      className="grid gap-4 border border-[var(--retail-line)] p-4 md:grid-cols-[1fr_auto]"
                    >
                      <div>
                        <h3 className="text-[24px] font-black leading-none tracking-[-0.06em]">
                          {item.productName}
                        </h3>

                        <p className="mt-2 text-sm font-bold text-[var(--retail-muted)]">
                          SKU: {item.productSku || "Not set"} • Qty{" "}
                          {item.quantity}
                        </p>
                      </div>

                      <div className="text-left md:text-right">
                        <p className="text-sm font-bold text-[var(--retail-muted)]">
                          {formatMoney(item.unitPriceCents)} each
                        </p>

                        <p className="mt-1 text-xl font-black text-[var(--retail-gold)]">
                          {formatMoney(item.lineTotalCents)}
                        </p>
                      </div>
                    </article>
                  ))}
                </div>
              </section>
            </div>

            <aside className="space-y-6 xl:sticky xl:top-6 xl:h-fit">
              <AdminOrderActionPanel order={order} />
              <section className="border border-[var(--retail-charcoal)] bg-[var(--retail-charcoal)] p-6 text-white">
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
                      Customer will collect and pay at the store.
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
              </section>

              {order.fulfillmentType === "DELIVERY" ? (
                <AssignDriverPanel
                  fixedOrderId={order.id}
                  fixedOrderLabel={order.orderNumber}
                />
              ) : null}
            </aside>
          </section>
        </>
      ) : null}
    </AdminShell>
  );
}
