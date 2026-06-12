"use client";

import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Order } from "@/types/order";
import { formatMoney } from "@/lib/format-money";

export function OrderCard({ order }: { order: Order }) {
  return (
    <Link
      href={`/orders/${order.id}`}
      className="block rounded-[28px] bg-[var(--surface)] p-5 transition hover:bg-white"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-black uppercase tracking-[0.14em] text-[var(--olive-dark)]">
            {order.orderNumber}
          </p>

          <h3 className="mt-2 text-2xl font-black leading-none tracking-[-0.05em]">
            {order.status.replaceAll("_", " ")}
          </h3>

          <p className="mt-2 text-sm font-bold text-[var(--text-muted)]">
            {order.fulfillmentType} • {order.paymentStatus}
          </p>

          <p className="mt-3 text-lg font-black">
            {formatMoney(order.totalCents)}
          </p>
        </div>

        <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[var(--yellow)]">
          <ChevronRight className="h-5 w-5" />
        </div>
      </div>
    </Link>
  );
}
