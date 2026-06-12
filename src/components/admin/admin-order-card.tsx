"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import {
  CreditCard,
  Eye,
  MapPin,
  PackageCheck,
  Phone,
  Truck,
} from "lucide-react";
import { Order } from "@/types/order";
import { formatMoney } from "@/lib/format-money";
import { useUpdateAdminOrderStatus } from "@/hooks/use-admin-orders";
import { cn } from "@/lib/cn";
import { PremiumSelect } from "@/components/ui/premium-select";
import { formatStatusLabel, getPremiumStatusClass } from "@/lib/premium-status";

type EditableOrderStatus =
  | "PENDING"
  | "CONFIRMED"
  | "PACKING"
  | "READY_FOR_PICKUP"
  | "OUT_FOR_DELIVERY"
  | "DELIVERED"
  | "COLLECTED"
  | "DELIVERY_FAILED"
  | "CANCELLED";

const statusOptions = [
  { label: "Pending", value: "PENDING" },
  { label: "Confirmed", value: "CONFIRMED" },
  { label: "Packing", value: "PACKING" },
  { label: "Ready for pickup", value: "READY_FOR_PICKUP" },
  { label: "Out for delivery", value: "OUT_FOR_DELIVERY" },
  { label: "Delivered", value: "DELIVERED" },
  { label: "Collected", value: "COLLECTED" },
  { label: "Delivery failed", value: "DELIVERY_FAILED" },
  { label: "Cancelled", value: "CANCELLED" },
];

export function AdminOrderCard({ order }: { order: Order }) {
  const updateOrderStatus = useUpdateAdminOrderStatus();

  const [status, setStatus] = useState<Order["status"]>(order.status);
  const [note, setNote] = useState("");

  async function handleUpdateStatus(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    await updateOrderStatus.mutateAsync({
      orderId: order.id,
      status,
      note: note || `Admin changed order status to ${status}.`,
    });

    setNote("");
  }

  return (
    <article className="border border-[var(--retail-line)] bg-white p-5 transition hover:border-[var(--retail-black)]">
      <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_360px]">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={cn(
                "premium-badge",
                getPremiumStatusClass(order.status),
              )}
            >
              {formatStatusLabel(order.status)}
            </span>

            <span className="premium-badge bg-[var(--retail-charcoal)] text-white">
              {formatStatusLabel(order.fulfillmentType)}
            </span>

            <span
              className={cn(
                "premium-badge",
                getPremiumStatusClass(order.paymentStatus),
              )}
            >
              {formatStatusLabel(order.paymentStatus)}
            </span>
          </div>

          <div className="mt-5 flex flex-wrap items-start justify-between gap-4">
            <div className="min-w-0">
              <h3 className="truncate text-[30px] font-black leading-none tracking-[-0.07em] text-[var(--retail-black)] md:text-[42px]">
                {order.orderNumber}
              </h3>

              <p className="mt-3 text-sm font-black text-[var(--retail-black)]">
                {order.customerName}
              </p>

              <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-bold text-[var(--retail-muted)]">
                <span className="inline-flex items-center gap-1">
                  <Phone className="h-3.5 w-3.5 text-[var(--retail-gold)]" />
                  {order.customerPhone}
                </span>

                <span className="inline-flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5 text-[var(--retail-gold)]" />
                  {order.deliveryCity || "Pickup"}
                </span>
              </div>
            </div>

            <div className="bg-[var(--retail-gold)] px-4 py-3 text-sm font-black text-white md:text-base">
              {formatMoney(order.totalCents)}
            </div>
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-3">
            <div className="border border-[var(--retail-line)] bg-[#f7f7f5] p-4">
              <Truck className="h-5 w-5 text-[var(--retail-gold)]" />
              <p className="mt-2 text-[10px] font-black uppercase tracking-[0.12em] text-[var(--retail-muted)]">
                Fulfillment
              </p>
              <p className="mt-1 truncate text-sm font-black">
                {formatStatusLabel(order.fulfillmentType)}
              </p>
            </div>

            <div className="border border-[var(--retail-line)] bg-[#f7f7f5] p-4">
              <CreditCard className="h-5 w-5 text-[var(--retail-gold)]" />
              <p className="mt-2 text-[10px] font-black uppercase tracking-[0.12em] text-[var(--retail-muted)]">
                Method
              </p>
              <p className="mt-1 truncate text-sm font-black">
                {formatStatusLabel(order.paymentMethod)}
              </p>
            </div>

            <div className="border border-[var(--retail-line)] bg-[#f7f7f5] p-4">
              <PackageCheck className="h-5 w-5 text-[var(--retail-gold)]" />
              <p className="mt-2 text-[10px] font-black uppercase tracking-[0.12em] text-[var(--retail-muted)]">
                Items
              </p>
              <p className="mt-1 text-sm font-black">
                {order.items?.length ?? 0}
              </p>
            </div>
          </div>

          <Link
            href={`/admin/orders/${order.id}`}
            className="mt-5 inline-flex h-12 items-center justify-center gap-2 border border-[var(--retail-black)] bg-white px-5 text-[12px] font-black uppercase tracking-[0.12em] text-[var(--retail-black)] transition hover:bg-[var(--retail-black)] hover:text-white"
          >
            <Eye className="h-4 w-4" />
            View order
          </Link>
        </div>

        <form
          onSubmit={handleUpdateStatus}
          className="border border-[var(--retail-line)] bg-[#f7f7f5] p-4"
        >
          <p className="text-xs font-black uppercase tracking-[0.14em] text-[var(--retail-muted)]">
            Update status
          </p>

          <div className="mt-4">
            <PremiumSelect
              name="status"
              value={status}
              options={statusOptions}
              onChange={(value: string) =>
                setStatus(value as EditableOrderStatus as Order["status"])
              }
            />
          </div>

          <input
            value={note}
            onChange={(event) => setNote(event.target.value)}
            placeholder="Optional admin note"
            className="mt-3 h-12 w-full border border-[var(--retail-line)] bg-white px-4 text-sm font-bold outline-none"
          />

          <button
            disabled={updateOrderStatus.isPending || status === order.status}
            className="premium-button-dark mt-3 flex h-12 w-full items-center justify-center px-5 text-sm disabled:opacity-40"
          >
            {updateOrderStatus.isPending ? "Saving..." : "Update order"}
          </button>
        </form>
      </div>
    </article>
  );
}
