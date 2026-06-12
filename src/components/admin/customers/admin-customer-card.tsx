"use client";

import {
  CreditCard,
  Mail,
  MapPin,
  Phone,
  ReceiptText,
  ShoppingBag,
  UserRound,
} from "lucide-react";
import { AdminCustomer } from "@/types/admin-customer";
import { formatMoney } from "@/lib/format-money";
import { cn } from "@/lib/cn";

function paymentStatusClass(status: string) {
  if (status === "PAID") return "bg-green-100 text-green-800";
  if (status === "UNPAID") return "bg-[var(--retail-gold)] text-white";
  return "bg-red-100 text-red-800";
}

export function AdminCustomerCard({ customer }: { customer: AdminCustomer }) {
  const isRepeatCustomer = customer.totalOrders > 1;

  return (
    <article className="grid gap-5 border border-[var(--retail-line)] bg-white p-5 transition hover:border-[var(--retail-black)] xl:grid-cols-[1fr_360px]">
      <div className="min-w-0">
        <div className="flex flex-wrap gap-2">
          <span
            className={cn(
              "px-3 py-1 text-[10px] font-black uppercase tracking-[0.12em]",
              paymentStatusClass(customer.lastPaymentStatus),
            )}
          >
            {customer.lastPaymentStatus}
          </span>

          {isRepeatCustomer ? (
            <span className="bg-[var(--retail-charcoal)] px-3 py-1 text-[10px] font-black uppercase tracking-[0.12em] text-white">
              Repeat customer
            </span>
          ) : (
            <span className="border border-[var(--retail-line)] bg-white px-3 py-1 text-[10px] font-black uppercase tracking-[0.12em] text-[var(--retail-muted)]">
              New customer
            </span>
          )}
        </div>

        <div className="mt-5 flex items-start gap-4">
          <div className="flex h-14 w-14 shrink-0 items-center justify-center border border-[var(--retail-line)] bg-[#efeeeb]">
            <UserRound className="h-7 w-7 text-[var(--retail-gold)]" />
          </div>

          <div className="min-w-0">
            <h3 className="truncate text-[34px] font-black leading-[0.88] tracking-[-0.08em] text-[var(--retail-black)] md:text-[48px]">
              {customer.name}
            </h3>

            <p className="mt-3 text-sm font-bold text-[var(--retail-muted)]">
              Last order: {customer.lastOrderStatus.replaceAll("_", " ")}
            </p>
          </div>
        </div>

        <div className="mt-6 grid gap-3 md:grid-cols-2">
          <div className="flex min-w-0 items-center gap-3 border border-[var(--retail-line)] bg-white p-4">
            <Mail className="h-5 w-5 shrink-0 text-[var(--retail-gold)]" />
            <p className="truncate text-sm font-black">{customer.email}</p>
          </div>

          <div className="flex min-w-0 items-center gap-3 border border-[var(--retail-line)] bg-white p-4">
            <Phone className="h-5 w-5 shrink-0 text-[var(--retail-gold)]" />
            <p className="truncate text-sm font-black">{customer.phone}</p>
          </div>
        </div>

        <div className="mt-3 grid grid-cols-2 gap-3 md:grid-cols-4">
          <div className="border border-[var(--retail-line)] bg-white p-4">
            <ShoppingBag className="h-5 w-5 text-[var(--retail-gold)]" />
            <p className="mt-3 text-[10px] font-black uppercase tracking-[0.14em] text-[var(--retail-muted)]">
              Orders
            </p>
            <p className="mt-2 text-[30px] font-black leading-none tracking-[-0.07em]">
              {customer.totalOrders}
            </p>
          </div>

          <div className="border border-[var(--retail-line)] bg-white p-4">
            <CreditCard className="h-5 w-5 text-[var(--retail-gold)]" />
            <p className="mt-3 text-[10px] font-black uppercase tracking-[0.14em] text-[var(--retail-muted)]">
              Paid
            </p>
            <p className="mt-2 text-sm font-black">
              {formatMoney(customer.paidSpendCents)}
            </p>
          </div>

          <div className="border border-[var(--retail-line)] bg-white p-4">
            <ReceiptText className="h-5 w-5 text-[var(--retail-gold)]" />
            <p className="mt-3 text-[10px] font-black uppercase tracking-[0.14em] text-[var(--retail-muted)]">
              Unpaid
            </p>
            <p className="mt-2 text-sm font-black">
              {formatMoney(customer.unpaidValueCents)}
            </p>
          </div>

          <div className="border border-[var(--retail-line)] bg-white p-4">
            <MapPin className="h-5 w-5 text-[var(--retail-gold)]" />
            <p className="mt-3 text-[10px] font-black uppercase tracking-[0.14em] text-[var(--retail-muted)]">
              Location
            </p>
            <p className="mt-2 truncate text-sm font-black">
              {customer.cities.length > 0
                ? customer.cities.join(", ")
                : "Pickup"}
            </p>
          </div>
        </div>
      </div>

      <aside className="border-t border-[var(--retail-line)] pt-5 xl:border-l xl:border-t-0 xl:pl-5 xl:pt-0">
        <p className="text-[11px] font-black uppercase tracking-[0.16em] text-[var(--retail-muted)]">
          Customer value
        </p>

        <h4 className="mt-4 text-[44px] font-black leading-[0.88] tracking-[-0.08em] text-[var(--retail-gold)]">
          {formatMoney(customer.paidSpendCents)}
        </h4>

        <p className="mt-4 text-sm font-bold leading-snug text-[var(--retail-muted)]">
          Total confirmed paid spend from this customer.
        </p>

        <div className="mt-6 border-y border-[var(--retail-line)] py-5">
          <div className="flex items-center justify-between gap-4">
            <p className="text-sm font-bold text-[var(--retail-muted)]">
              Delivery orders
            </p>
            <p className="text-sm font-black">{customer.deliveryOrders}</p>
          </div>

          <div className="mt-3 flex items-center justify-between gap-4">
            <p className="text-sm font-bold text-[var(--retail-muted)]">
              Pickup orders
            </p>
            <p className="text-sm font-black">{customer.pickupOrders}</p>
          </div>

          <div className="mt-3 flex items-center justify-between gap-4">
            <p className="text-sm font-bold text-[var(--retail-muted)]">
              Unpaid orders
            </p>
            <p className="text-sm font-black">{customer.unpaidOrders}</p>
          </div>
        </div>

        <p className="mt-5 text-[11px] font-black uppercase tracking-[0.14em] text-[var(--retail-muted)]">
          Last order date
        </p>

        <p className="mt-2 text-sm font-black">
          {new Date(customer.lastOrderAt).toLocaleString()}
        </p>
      </aside>
    </article>
  );
}
