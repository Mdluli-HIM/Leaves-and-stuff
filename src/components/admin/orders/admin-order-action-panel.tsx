"use client";

import { FormEvent, useState } from "react";
import {
  AlertTriangle,
  CheckCircle2,
  CreditCard,
  PackageCheck,
  ShieldCheck,
  Truck,
  XCircle,
} from "lucide-react";
import { Order } from "@/types/order";
import { formatMoney } from "@/lib/format-money";
import {
  useConfirmAdminOrderPayment,
  useUpdateAdminOrderStatus,
} from "@/hooks/use-admin-order-actions";
import { PremiumSelect } from "@/components/ui/premium-select";

function getNextStatusAction(order: Order) {
  if (order.status === "PENDING") {
    return {
      label: "Confirm order",
      status: "CONFIRMED" as const,
      icon: ShieldCheck,
      note: "Admin confirmed the order.",
    };
  }

  if (order.status === "CONFIRMED") {
    return {
      label: "Start packing",
      status: "PACKING" as const,
      icon: PackageCheck,
      note: "Admin moved order to packing.",
    };
  }

  if (order.status === "PACKING") {
    if (order.fulfillmentType === "DELIVERY") {
      return {
        label: "Send out for delivery",
        status: "OUT_FOR_DELIVERY" as const,
        icon: Truck,
        note: "Admin marked order as out for delivery.",
      };
    }

    return {
      label: "Mark delivered",
      status: "DELIVERED" as const,
      icon: CheckCircle2,
      note: "Admin completed pickup order.",
    };
  }

  if (order.status === "OUT_FOR_DELIVERY") {
    return {
      label: "Mark delivered",
      status: "DELIVERED" as const,
      icon: CheckCircle2,
      note: "Admin marked order as delivered.",
    };
  }

  return null;
}

function isClosedOrder(status: string) {
  return (
    status === "DELIVERED" ||
    status === "CANCELLED" ||
    status === "DELIVERY_FAILED"
  );
}

export function AdminOrderActionPanel({ order }: { order: Order }) {
  const updateStatus = useUpdateAdminOrderStatus();
  const confirmPayment = useConfirmAdminOrderPayment();

  const nextAction = getNextStatusAction(order);
  const isPaid = order.paymentStatus === "PAID";
  const isClosed = isClosedOrder(order.status);

  const [paymentMethod, setPaymentMethod] = useState<
    "TAP_ON_DELIVERY" | "CASH_ON_DELIVERY" | "CARD_ON_PICKUP" | "CASH_ON_PICKUP"
  >(
    order.fulfillmentType === "DELIVERY" ? "TAP_ON_DELIVERY" : "CARD_ON_PICKUP",
  );

  const [paymentReference, setPaymentReference] = useState(
    `PAY-${order.orderNumber}`,
  );
  const [paymentNote, setPaymentNote] = useState("");

  const [failedReason, setFailedReason] = useState("");
  const [cancelReason, setCancelReason] = useState("");

  async function handleNextStatus() {
    if (!nextAction) return;

    await updateStatus.mutateAsync({
      orderId: order.id,
      status: nextAction.status,
      note: nextAction.note,
    });
  }

  async function handleConfirmPayment(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    await confirmPayment.mutateAsync({
      orderId: order.id,
      method: paymentMethod,
      amountCents: order.totalCents,
      reference: paymentReference || `PAY-${order.orderNumber}`,
      note:
        paymentNote ||
        `Admin confirmed ${paymentMethod
          .replaceAll("_", " ")
          .toLowerCase()} payment.`,
    });
  }

  async function handleFailedDelivery(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    await updateStatus.mutateAsync({
      orderId: order.id,
      status: "DELIVERY_FAILED",
      failedReason: failedReason || "Delivery failed.",
      note: failedReason || "Delivery failed.",
    });

    setFailedReason("");
  }

  async function handleCancelOrder(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    await updateStatus.mutateAsync({
      orderId: order.id,
      status: "CANCELLED",
      note: cancelReason || "Admin cancelled the order.",
    });

    setCancelReason("");
  }

  const NextIcon = nextAction?.icon;

  return (
    <section className="border border-[var(--retail-charcoal)] bg-[var(--retail-charcoal)] p-6 text-white">
      <p className="text-[11px] font-black uppercase tracking-[0.2em] text-white/50">
        Admin actions
      </p>

      <h2 className="mt-5 text-[42px] font-black leading-[0.88] tracking-[-0.08em]">
        Control order.
      </h2>

      <p className="mt-5 text-sm font-bold leading-snug text-white/60">
        Update the order workflow, confirm payment, or close the order if there
        is a delivery issue.
      </p>

      <div className="mt-7 border-y border-white/15 py-5">
        <div className="flex items-center justify-between gap-4">
          <p className="text-sm font-bold text-white/60">Current status</p>
          <p className="text-right text-sm font-black">
            {order.status.replaceAll("_", " ")}
          </p>
        </div>

        <div className="mt-3 flex items-center justify-between gap-4">
          <p className="text-sm font-bold text-white/60">Payment</p>
          <p className="text-right text-sm font-black">{order.paymentStatus}</p>
        </div>

        <div className="mt-3 flex items-center justify-between gap-4">
          <p className="text-sm font-bold text-white/60">Total</p>
          <p className="text-right text-sm font-black text-[var(--retail-gold)]">
            {formatMoney(order.totalCents)}
          </p>
        </div>
      </div>

      {nextAction && NextIcon ? (
        <button
          type="button"
          onClick={handleNextStatus}
          disabled={updateStatus.isPending || isClosed}
          className="premium-button-gold mt-6 flex h-14 w-full items-center justify-center gap-2 text-sm disabled:opacity-40"
        >
          <NextIcon className="h-5 w-5" />
          {updateStatus.isPending ? "Updating..." : nextAction.label}
        </button>
      ) : (
        <div className="mt-6 border border-white/15 p-4">
          <CheckCircle2 className="h-6 w-6 text-[var(--retail-gold)]" />

          <p className="mt-3 text-sm font-black">
            No next workflow action available.
          </p>

          <p className="mt-1 text-xs font-bold leading-snug text-white/45">
            This order may already be completed, cancelled, or failed.
          </p>
        </div>
      )}

      {!isPaid ? (
        <form
          onSubmit={handleConfirmPayment}
          className="mt-6 border-t border-white/15 pt-6"
        >
          <p className="text-[11px] font-black uppercase tracking-[0.2em] text-white/50">
            Confirm payment
          </p>

          <div className="mt-4 space-y-3">
            <PremiumSelect
              name="paymentMethod"
              value={paymentMethod}
              options={[
                { label: "Tap on delivery", value: "TAP_ON_DELIVERY" },
                { label: "Cash on delivery", value: "CASH_ON_DELIVERY" },
                { label: "Card on pickup", value: "CARD_ON_PICKUP" },
                { label: "Cash on pickup", value: "CASH_ON_PICKUP" },
              ]}
              onChange={(value: string) =>
                setPaymentMethod(
                  value as
                    | "TAP_ON_DELIVERY"
                    | "CASH_ON_DELIVERY"
                    | "CARD_ON_PICKUP"
                    | "CASH_ON_PICKUP",
                )
              }
            />

            <input
              value={paymentReference}
              onChange={(event) => setPaymentReference(event.target.value)}
              placeholder="Payment reference"
              className="h-12 w-full border border-white/15 bg-white px-4 text-sm font-bold text-[var(--retail-black)]"
            />

            <input
              value={paymentNote}
              onChange={(event) => setPaymentNote(event.target.value)}
              placeholder="Payment note optional"
              className="h-12 w-full border border-white/15 bg-white px-4 text-sm font-bold text-[var(--retail-black)]"
            />
          </div>

          <button
            disabled={confirmPayment.isPending || isClosed}
            className="mt-4 flex h-14 w-full items-center justify-center gap-2 bg-white text-sm font-black uppercase tracking-[0.12em] text-[var(--retail-black)] transition hover:bg-[var(--retail-gold)] hover:text-white disabled:opacity-40"
          >
            <CreditCard className="h-5 w-5" />
            {confirmPayment.isPending ? "Confirming..." : "Confirm payment"}
          </button>
        </form>
      ) : (
        <div className="mt-6 border border-green-300 bg-green-50 p-4 text-green-800">
          <CheckCircle2 className="h-6 w-6" />
          <p className="mt-3 text-sm font-black">Payment already confirmed.</p>
        </div>
      )}

      {order.fulfillmentType === "DELIVERY" && !isClosed ? (
        <form
          onSubmit={handleFailedDelivery}
          className="mt-6 border-t border-white/15 pt-6"
        >
          <p className="text-[11px] font-black uppercase tracking-[0.2em] text-white/50">
            Failed delivery
          </p>

          <input
            value={failedReason}
            onChange={(event) => setFailedReason(event.target.value)}
            placeholder="Reason: customer unavailable, wrong address..."
            className="mt-4 h-12 w-full border border-white/15 bg-white px-4 text-sm font-bold text-[var(--retail-black)]"
          />

          <button
            disabled={updateStatus.isPending}
            className="mt-4 flex h-14 w-full items-center justify-center gap-2 bg-red-700 text-xs font-black uppercase tracking-[0.12em] text-white disabled:opacity-40"
          >
            <AlertTriangle className="h-4 w-4" />
            Mark delivery failed
          </button>
        </form>
      ) : null}

      {!isClosed ? (
        <form
          onSubmit={handleCancelOrder}
          className="mt-6 border-t border-white/15 pt-6"
        >
          <p className="text-[11px] font-black uppercase tracking-[0.2em] text-white/50">
            Cancel order
          </p>

          <input
            value={cancelReason}
            onChange={(event) => setCancelReason(event.target.value)}
            placeholder="Cancellation reason optional"
            className="mt-4 h-12 w-full border border-white/15 bg-white px-4 text-sm font-bold text-[var(--retail-black)]"
          />

          <button
            disabled={updateStatus.isPending}
            className="mt-4 flex h-14 w-full items-center justify-center gap-2 bg-red-950 text-xs font-black uppercase tracking-[0.12em] text-white disabled:opacity-40"
          >
            <XCircle className="h-4 w-4" />
            Cancel order
          </button>
        </form>
      ) : null}

      {updateStatus.isError || confirmPayment.isError ? (
        <p className="mt-5 border border-red-200 bg-red-50 px-4 py-3 text-xs font-bold text-red-700">
          Action failed. Check your backend route validation and current order
          status.
        </p>
      ) : null}

      {updateStatus.isSuccess || confirmPayment.isSuccess ? (
        <p className="mt-5 border border-green-200 bg-green-50 px-4 py-3 text-xs font-bold text-green-700">
          Order action completed successfully.
        </p>
      ) : null}
    </section>
  );
}
