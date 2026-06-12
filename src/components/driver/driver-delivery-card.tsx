"use client";

import Link from "next/link";
import { ChevronRight, CreditCard, MapPin, Package } from "lucide-react";
import { Order } from "@/types/order";
import { formatMoney } from "@/lib/format-money";
import { DriverStatusPill } from "./driver-status-pill";

export function DriverDeliveryCard({ delivery }: { delivery: Order }) {
  return (
    <Link
      href={`/driver/deliveries/${delivery.id}`}
      className="block rounded-[30px] bg-[var(--surface)] p-5 transition hover:bg-white"
    >
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <DriverStatusPill status={delivery.status} />

          <h3 className="mt-3 text-2xl font-black leading-none tracking-[-0.05em]">
            {delivery.orderNumber}
          </h3>

          <p className="mt-2 truncate text-sm font-bold text-[var(--text-muted)]">
            {delivery.customerName} • {delivery.customerPhone}
          </p>
        </div>

        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--yellow)]">
          <ChevronRight className="h-5 w-5" />
        </div>
      </div>

      <div className="mt-5 grid gap-3 md:grid-cols-3">
        <div className="rounded-[20px] bg-[var(--app-bg-soft)] p-4">
          <MapPin className="h-5 w-5 text-[var(--olive-dark)]" />
          <p className="mt-2 line-clamp-2 text-xs font-black uppercase tracking-[0.08em] text-[var(--text-muted)]">
            {delivery.deliveryAddressLine1 || "Pickup order"}
          </p>
        </div>

        <div className="rounded-[20px] bg-[var(--app-bg-soft)] p-4">
          <CreditCard className="h-5 w-5 text-[var(--olive-dark)]" />
          <p className="mt-2 text-sm font-black">
            {formatMoney(delivery.totalCents)}
          </p>
          <p className="text-[10px] font-black uppercase text-[var(--text-muted)]">
            {delivery.paymentStatus}
          </p>
        </div>

        <div className="rounded-[20px] bg-[var(--app-bg-soft)] p-4">
          <Package className="h-5 w-5 text-[var(--olive-dark)]" />
          <p className="mt-2 text-sm font-black">
            {delivery.items?.length ?? 0} items
          </p>
          <p className="text-[10px] font-black uppercase text-[var(--text-muted)]">
            {delivery.fulfillmentType}
          </p>
        </div>
      </div>
    </Link>
  );
}
