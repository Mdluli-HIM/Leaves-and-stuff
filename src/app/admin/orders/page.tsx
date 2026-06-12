"use client";

import Link from "next/link";
import {
  CreditCard,
  PackageCheck,
  Search,
  ShoppingBag,
  Truck,
} from "lucide-react";
import { useMemo, useState } from "react";
import { AdminShell } from "@/components/admin/admin-shell";
import { useAdminOrders } from "@/hooks/use-admin-orders";
import { formatMoney } from "@/lib/format-money";

const orderFilters = [
  "ALL",
  "PENDING",
  "CONFIRMED",
  "PACKING",
  "OUT_FOR_DELIVERY",
  "DELIVERED",
  "DELIVERY_FAILED",
  "CANCELLED",
  "UNPAID",
  "PAID",
] as const;

function getOrderBadgeClass(value: string) {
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

export default function AdminOrdersPage() {
  const { data: orders = [], isLoading } = useAdminOrders();

  const [search, setSearch] = useState("");
  const [selectedFilter, setSelectedFilter] =
    useState<(typeof orderFilters)[number]>("ALL");

  const unpaidOrders = orders.filter(
    (order) => order.paymentStatus === "UNPAID",
  );
  const paidOrders = orders.filter((order) => order.paymentStatus === "PAID");
  const deliveryOrders = orders.filter(
    (order) => order.fulfillmentType === "DELIVERY",
  );

  const paidRevenueCents = paidOrders.reduce(
    (sum, order) => sum + order.totalCents,
    0,
  );

  const filteredOrders = useMemo(() => {
    const searchValue = search.toLowerCase().trim();

    return orders.filter((order) => {
      const filterMatches =
        selectedFilter === "ALL" ||
        order.status === selectedFilter ||
        order.paymentStatus === selectedFilter;

      const searchMatches =
        searchValue.length === 0 ||
        order.orderNumber.toLowerCase().includes(searchValue) ||
        order.customerName.toLowerCase().includes(searchValue) ||
        order.customerEmail.toLowerCase().includes(searchValue) ||
        order.customerPhone.toLowerCase().includes(searchValue);

      return filterMatches && searchMatches;
    });
  }, [orders, search, selectedFilter]);

  return (
    <AdminShell>
      <header className="mb-10 border-b border-[var(--retail-line)] pb-8">
        <p className="premium-eyebrow">Order management</p>

        <div className="mt-3 grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
          <div>
            <h1 className="text-[58px] font-black leading-[0.84] tracking-[-0.09em] text-[var(--retail-black)] md:text-[96px]">
              Orders
            </h1>

            <p className="mt-5 max-w-[720px] text-base font-bold leading-snug text-[var(--retail-muted)]">
              Manage the full order workflow from received, confirmed, packed,
              assigned and delivered.
            </p>
          </div>

          <div>
            <div className="frameless-search-wrap flex h-14 items-center gap-4 bg-transparent">
              <Search className="h-5 w-5 shrink-0 text-[var(--retail-muted)]" />

              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search order, customer, phone..."
                className="frameless-search-input h-full w-full text-[16px] font-bold text-[var(--retail-black)] placeholder:text-[var(--retail-muted)]"
              />
            </div>

            <p className="mt-4 max-w-[560px] text-[13px] font-bold leading-snug text-[var(--retail-muted)]">
              Search by order number, customer name, email or phone number.
            </p>
          </div>
        </div>
      </header>

      <section className="mb-6 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <article className="premium-card p-5">
          <ShoppingBag className="h-6 w-6 text-[var(--retail-gold)]" />
          <p className="mt-8 text-[11px] font-black uppercase tracking-[0.16em] text-[var(--retail-muted)]">
            Total orders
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
            {isLoading ? "—" : formatMoney(paidRevenueCents)}
          </h2>
        </article>

        <article className="premium-card p-5">
          <PackageCheck className="h-6 w-6 text-[var(--retail-gold)]" />
          <p className="mt-8 text-[11px] font-black uppercase tracking-[0.16em] text-[var(--retail-muted)]">
            Unpaid
          </p>
          <h2 className="mt-2 text-[48px] font-black leading-none tracking-[-0.08em]">
            {isLoading ? "—" : unpaidOrders.length}
          </h2>
        </article>

        <article className="premium-card-dark p-5">
          <Truck className="h-6 w-6 text-[var(--retail-gold)]" />
          <p className="mt-8 text-[11px] font-black uppercase tracking-[0.16em] text-white/50">
            Delivery orders
          </p>
          <h2 className="mt-2 text-[48px] font-black leading-none tracking-[-0.08em]">
            {isLoading ? "—" : deliveryOrders.length}
          </h2>
        </article>
      </section>

      <section className="premium-section-line mb-8 py-4">
        <div className="app-scrollbar flex gap-8 overflow-x-auto">
          {orderFilters.map((filter) => (
            <button
              key={filter}
              onClick={() => setSelectedFilter(filter)}
              className={`shrink-0 text-[12px] font-black uppercase tracking-[0.13em] transition ${
                selectedFilter === filter
                  ? "text-[var(--retail-gold)]"
                  : "text-[var(--retail-muted)] hover:text-[var(--retail-black)]"
              }`}
            >
              {filter.replaceAll("_", " ")}
            </button>
          ))}
        </div>
      </section>

      {isLoading ? (
        <section className="space-y-4">
          {[0, 1, 2, 3].map((item) => (
            <div
              key={item}
              className="h-48 animate-pulse border border-[var(--retail-line)] bg-white"
            />
          ))}
        </section>
      ) : null}

      {!isLoading && filteredOrders.length > 0 ? (
        <section className="space-y-4">
          {filteredOrders.map((order) => (
            <Link
              key={order.id}
              href={`/admin/orders/${order.id}`}
              className="grid gap-5 border border-[var(--retail-line)] bg-white p-5 transition hover:border-[var(--retail-black)] xl:grid-cols-[1fr_auto]"
            >
              <div className="min-w-0">
                <div className="flex flex-wrap gap-2">
                  <span
                    className={`px-3 py-1 text-[10px] font-black uppercase tracking-[0.12em] ${getOrderBadgeClass(
                      order.status,
                    )}`}
                  >
                    {order.status.replaceAll("_", " ")}
                  </span>

                  <span
                    className={`px-3 py-1 text-[10px] font-black uppercase tracking-[0.12em] ${getOrderBadgeClass(
                      order.paymentStatus,
                    )}`}
                  >
                    {order.paymentStatus}
                  </span>

                  <span className="bg-[var(--retail-charcoal)] px-3 py-1 text-[10px] font-black uppercase tracking-[0.12em] text-white">
                    {order.fulfillmentType}
                  </span>
                </div>

                <h2 className="mt-5 text-[34px] font-black leading-none tracking-[-0.08em] md:text-[44px]">
                  {order.orderNumber}
                </h2>

                <div className="mt-4 grid gap-2 text-sm font-bold text-[var(--retail-muted)] md:grid-cols-3">
                  <p className="truncate">{order.customerName}</p>
                  <p className="truncate">{order.customerPhone}</p>
                  <p className="truncate">{order.customerEmail}</p>
                </div>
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

      {!isLoading && filteredOrders.length === 0 ? (
        <section className="premium-card px-6 py-20 text-center">
          <ShoppingBag className="mx-auto h-10 w-10 text-[var(--retail-gold)]" />

          <h2 className="mt-6 text-[52px] font-black leading-[0.86] tracking-[-0.09em]">
            No orders found.
          </h2>

          <p className="mx-auto mt-4 max-w-[420px] text-sm font-bold leading-snug text-[var(--retail-muted)]">
            Try another search term or status filter.
          </p>
        </section>
      ) : null}
    </AdminShell>
  );
}
