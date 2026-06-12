"use client";

import { FormEvent, useState } from "react";
import {
  Banknote,
  CheckCircle2,
  CreditCard,
  PackageCheck,
  ReceiptText,
  Truck,
} from "lucide-react";
import { Order } from "@/types/order";
import { formatMoney } from "@/lib/format-money";
import { cn } from "@/lib/cn";
import { useConfirmAdminPayment } from "@/hooks/use-admin-payments";
import { PremiumSelect } from "@/components/ui/premium-select";

function paymentStatusClass(status: string) {
  if (status === "PAID") return "bg-green-100 text-green-800";
  if (status === "FAILED") return "bg-red-100 text-red-800";
  if (status === "REFUNDED") return "bg-orange-100 text-orange-800";

  return "bg-[var(--retail-gold)] text-white";
}

function orderStatusClass(status: string) {
  if (status === "DELIVERED" || status === "COLLECTED") {
    return "bg-green-100 text-green-800";
  }

  if (status === "CANCELLED" || status === "DELIVERY_FAILED") {
    return "bg-red-100 text-red-800";
  }

  return "bg-[var(--retail-charcoal)] text-white";
}

export function AdminPaymentOrderCard({ order }: { order: Order }) {
  const confirmPayment = useConfirmAdminPayment();

  const [method, setMethod] = useState<
    "TAP_ON_DELIVERY" | "CASH_ON_DELIVERY" | "CARD_ON_PICKUP" | "CASH_ON_PICKUP"
  >(
    order.fulfillmentType === "DELIVERY" ? "TAP_ON_DELIVERY" : "CARD_ON_PICKUP",
  );

  const [reference, setReference] = useState(`PAY-${order.orderNumber}`);
  const [note, setNote] = useState("");

  const isPaid = order.paymentStatus === "PAID";

  async function handleConfirmPayment(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    await confirmPayment.mutateAsync({
      orderId: order.id,
      method,
      amountCents: order.totalCents,
      reference: reference || `PAY-${order.orderNumber}`,
      note:
        note ||
        `Admin confirmed ${method.replaceAll("_", " ").toLowerCase()} payment.`,
    });
  }

  return (
    <article className="grid gap-5 border border-[var(--retail-line)] bg-white p-5 transition hover:border-[var(--retail-black)] xl:grid-cols-[1fr_420px]">
      <div className="min-w-0">
        <div className="flex flex-wrap gap-2">
          <span
            className={cn(
              "px-3 py-1 text-[10px] font-black uppercase tracking-[0.12em]",
              paymentStatusClass(order.paymentStatus),
            )}
          >
            {order.paymentStatus}
          </span>

          <span
            className={cn(
              "px-3 py-1 text-[10px] font-black uppercase tracking-[0.12em]",
              orderStatusClass(order.status),
            )}
          >
            {order.status.replaceAll("_", " ")}
          </span>

          <span className="border border-[var(--retail-line)] bg-white px-3 py-1 text-[10px] font-black uppercase tracking-[0.12em] text-[var(--retail-muted)]">
            {order.fulfillmentType}
          </span>
        </div>

        <div className="mt-5 flex flex-wrap items-start justify-between gap-5">
          <div className="min-w-0">
            <h3 className="truncate text-[34px] font-black leading-[0.88] tracking-[-0.08em] text-[var(--retail-black)] md:text-[48px]">
              {order.orderNumber}
            </h3>

            <p className="mt-3 text-sm font-black text-[var(--retail-black)]">
              {order.customerName}
            </p>

            <p className="mt-1 text-sm font-bold text-[var(--retail-muted)]">
              {order.customerPhone} • {order.customerEmail}
            </p>
          </div>

          <p className="text-[34px] font-black leading-none tracking-[-0.07em] text-[var(--retail-gold)]">
            {formatMoney(order.totalCents)}
          </p>
        </div>

        <div className="mt-6 grid gap-3 md:grid-cols-3">
          <div className="border border-[var(--retail-line)] bg-white p-4">
            <ReceiptText className="h-5 w-5 text-[var(--retail-gold)]" />
            <p className="mt-3 text-[10px] font-black uppercase tracking-[0.14em] text-[var(--retail-muted)]">
              Subtotal
            </p>
            <p className="mt-2 text-sm font-black">
              {formatMoney(order.subtotalCents)}
            </p>
          </div>

          <div className="border border-[var(--retail-line)] bg-white p-4">
            <Truck className="h-5 w-5 text-[var(--retail-gold)]" />
            <p className="mt-3 text-[10px] font-black uppercase tracking-[0.14em] text-[var(--retail-muted)]">
              Delivery
            </p>
            <p className="mt-2 text-sm font-black">
              {formatMoney(order.deliveryFeeCents)}
            </p>
          </div>

          <div className="border border-[var(--retail-line)] bg-white p-4">
            <PackageCheck className="h-5 w-5 text-[var(--retail-gold)]" />
            <p className="mt-3 text-[10px] font-black uppercase tracking-[0.14em] text-[var(--retail-muted)]">
              Items
            </p>
            <p className="mt-2 text-sm font-black">
              {order.items?.length ?? 0}
            </p>
          </div>
        </div>
      </div>

      <form
        onSubmit={handleConfirmPayment}
        className={cn(
          "border p-5",
          isPaid
            ? "border-green-200 bg-green-50"
            : "border-[var(--retail-charcoal)] bg-[var(--retail-charcoal)] text-white",
        )}
      >
        <div className="flex items-center justify-between gap-4">
          <p
            className={cn(
              "text-[11px] font-black uppercase tracking-[0.18em]",
              isPaid ? "text-green-700" : "text-white/50",
            )}
          >
            Payment action
          </p>

          {isPaid ? (
            <CheckCircle2 className="h-6 w-6 text-green-700" />
          ) : (
            <CreditCard className="h-6 w-6 text-[var(--retail-gold)]" />
          )}
        </div>

        {isPaid ? (
          <div className="mt-8">
            <h4 className="text-[42px] font-black leading-[0.88] tracking-[-0.08em] text-green-900">
              Payment confirmed.
            </h4>

            <p className="mt-5 text-sm font-bold leading-snug text-green-700">
              This order has already been marked as paid.
            </p>
          </div>
        ) : (
          <>
            <h4 className="mt-8 text-[42px] font-black leading-[0.88] tracking-[-0.08em]">
              Confirm payment.
            </h4>

            <p className="mt-4 text-sm font-bold leading-snug text-white/60">
              Use this when the customer pays by tap machine or cash during
              delivery/pickup.
            </p>

            <div className="mt-6 space-y-3">
              <PremiumSelect
                name="method"
                value={method}
                options={[
                  { label: "Tap on delivery", value: "TAP_ON_DELIVERY" },
                  { label: "Cash on delivery", value: "CASH_ON_DELIVERY" },
                  { label: "Card on pickup", value: "CARD_ON_PICKUP" },
                  { label: "Cash on pickup", value: "CASH_ON_PICKUP" },
                ]}
                onChange={(value) =>
                  setMethod(
                    value as
                      | "TAP_ON_DELIVERY"
                      | "CASH_ON_DELIVERY"
                      | "CARD_ON_PICKUP"
                      | "CASH_ON_PICKUP",
                  )
                }
              />

              <input
                value={reference}
                onChange={(event) => setReference(event.target.value)}
                placeholder="Payment reference"
                className="h-12 w-full border border-white/15 bg-white px-4 text-sm font-bold text-[var(--retail-black)]"
              />

              <input
                value={note}
                onChange={(event) => setNote(event.target.value)}
                placeholder="Optional payment note"
                className="h-12 w-full border border-white/15 bg-white px-4 text-sm font-bold text-[var(--retail-black)]"
              />
            </div>

            <button
              disabled={confirmPayment.isPending}
              className="premium-button-gold mt-5 flex h-14 w-full items-center justify-center gap-2 text-sm disabled:opacity-40"
            >
              {method.includes("CASH") ? (
                <Banknote className="h-4 w-4" />
              ) : (
                <CreditCard className="h-4 w-4" />
              )}

              {confirmPayment.isPending ? "Confirming..." : "Confirm payment"}
            </button>
          </>
        )}

        {confirmPayment.isError ? (
          <p className="mt-4 border border-red-200 bg-red-50 px-4 py-3 text-xs font-bold text-red-700">
            Payment confirmation failed. Check the order status or backend
            route.
          </p>
        ) : null}

        {confirmPayment.isSuccess ? (
          <p className="mt-4 border border-green-200 bg-green-50 px-4 py-3 text-xs font-bold text-green-700">
            Payment confirmed successfully.
          </p>
        ) : null}
      </form>
    </article>
  );
}
