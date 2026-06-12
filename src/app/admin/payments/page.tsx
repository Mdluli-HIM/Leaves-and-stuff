"use client";

import { CreditCard, Search, WalletCards, Banknote, Truck } from "lucide-react";
import { useMemo, useState } from "react";
import { AdminShell } from "@/components/admin/admin-shell";
import { AdminPaymentOrderCard } from "@/components/admin/payments/admin-payment-order-card";
import { formatMoney } from "@/lib/format-money";
import { useAdminOrders } from "@/hooks/use-admin-orders";

const paymentFilters = ["ALL", "UNPAID", "PAID", "DELIVERY", "PICKUP"] as const;

export default function AdminPaymentsPage() {
  const { data: orders = [], isLoading } = useAdminOrders();

  const [search, setSearch] = useState("");
  const [selectedFilter, setSelectedFilter] =
    useState<(typeof paymentFilters)[number]>("ALL");

  const paidOrders = orders.filter((order) => order.paymentStatus === "PAID");
  const unpaidOrders = orders.filter(
    (order) => order.paymentStatus === "UNPAID",
  );
  const deliveryOrders = orders.filter(
    (order) => order.fulfillmentType === "DELIVERY",
  );

  const paidRevenueCents = paidOrders.reduce(
    (sum, order) => sum + order.totalCents,
    0,
  );

  const unpaidRevenueCents = unpaidOrders.reduce(
    (sum, order) => sum + order.totalCents,
    0,
  );

  const filteredOrders = useMemo(() => {
    const searchValue = search.toLowerCase().trim();

    return orders.filter((order) => {
      const filterMatches =
        selectedFilter === "ALL" ||
        order.paymentStatus === selectedFilter ||
        order.fulfillmentType === selectedFilter;

      const searchMatches =
        searchValue.length === 0 ||
        order.orderNumber.toLowerCase().includes(searchValue) ||
        order.customerName.toLowerCase().includes(searchValue) ||
        order.customerPhone.toLowerCase().includes(searchValue) ||
        order.customerEmail.toLowerCase().includes(searchValue);

      return filterMatches && searchMatches;
    });
  }, [orders, search, selectedFilter]);

  return (
    <AdminShell>
      <header className="mb-10 border-b border-[var(--retail-line)] pb-8">
        <p className="premium-eyebrow">Payment control</p>

        <div className="mt-3 grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
          <div>
            <h1 className="text-[58px] font-black leading-[0.84] tracking-[-0.09em] text-[var(--retail-black)] md:text-[96px]">
              Payments
            </h1>

            <p className="mt-5 max-w-[720px] text-base font-bold leading-snug text-[var(--retail-muted)]">
              Confirm tap-on-delivery, cash-on-delivery, and pickup payments
              without a payment gateway.
            </p>
          </div>

          <div>
            <div className="frameless-search-wrap flex h-14 items-center gap-4 bg-transparent">
              <Search className="h-5 w-5 shrink-0 text-[var(--retail-muted)]" />

              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search payment by order, customer, phone..."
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
          <WalletCards className="h-6 w-6 text-[var(--retail-gold)]" />
          <p className="mt-8 text-[11px] font-black uppercase tracking-[0.16em] text-[var(--retail-muted)]">
            Confirmed paid
          </p>
          <h2 className="mt-2 text-[34px] font-black leading-none tracking-[-0.08em] md:text-[38px]">
            {isLoading ? "—" : formatMoney(paidRevenueCents)}
          </h2>
        </article>

        <article className="premium-card p-5">
          <CreditCard className="h-6 w-6 text-[var(--retail-gold)]" />
          <p className="mt-8 text-[11px] font-black uppercase tracking-[0.16em] text-[var(--retail-muted)]">
            Awaiting
          </p>
          <h2 className="mt-2 text-[34px] font-black leading-none tracking-[-0.08em] md:text-[38px]">
            {isLoading ? "—" : formatMoney(unpaidRevenueCents)}
          </h2>
        </article>

        <article className="premium-card p-5">
          <Banknote className="h-6 w-6 text-[var(--retail-gold)]" />
          <p className="mt-8 text-[11px] font-black uppercase tracking-[0.16em] text-[var(--retail-muted)]">
            Unpaid orders
          </p>
          <h2 className="mt-2 text-[48px] font-black leading-none tracking-[-0.08em]">
            {isLoading ? "—" : unpaidOrders.length}
          </h2>
        </article>

        <article className="premium-card-dark p-5">
          <Truck className="h-6 w-6 text-[var(--retail-gold)]" />
          <p className="mt-8 text-[11px] font-black uppercase tracking-[0.16em] text-white/50">
            Delivery payments
          </p>
          <h2 className="mt-2 text-[48px] font-black leading-none tracking-[-0.08em]">
            {isLoading ? "—" : deliveryOrders.length}
          </h2>
        </article>
      </section>

      <section className="mb-8 border border-[var(--retail-charcoal)] bg-[var(--retail-charcoal)] p-7 text-white">
        <p className="text-[11px] font-black uppercase tracking-[0.2em] text-white/50">
          Payment workflow
        </p>

        <h2 className="mt-5 max-w-[760px] text-[50px] font-black leading-[0.88] tracking-[-0.08em]">
          Orders online. Payment on handover.
        </h2>

        <p className="mt-5 max-w-[720px] text-base font-bold leading-snug text-white/60">
          Customers place orders through the website. Your driver arrives with
          the tap machine. Admin or driver confirms payment once collected.
        </p>
      </section>

      <section className="premium-section-line mb-8 py-4">
        <div className="app-scrollbar flex gap-8 overflow-x-auto">
          {paymentFilters.map((filter) => (
            <button
              key={filter}
              onClick={() => setSelectedFilter(filter)}
              className={`shrink-0 text-[12px] font-black uppercase tracking-[0.13em] transition ${
                selectedFilter === filter
                  ? "text-[var(--retail-gold)]"
                  : "text-[var(--retail-muted)] hover:text-[var(--retail-black)]"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>
      </section>

      {isLoading ? (
        <div className="space-y-4">
          {[0, 1, 2].map((item) => (
            <div
              key={item}
              className="h-72 animate-pulse border border-[var(--retail-line)] bg-white"
            />
          ))}
        </div>
      ) : null}

      {!isLoading && filteredOrders.length > 0 ? (
        <div className="space-y-4">
          {filteredOrders.map((order) => (
            <AdminPaymentOrderCard
              key={`${order.id}-${order.paymentStatus}`}
              order={order}
            />
          ))}
        </div>
      ) : null}

      {!isLoading && filteredOrders.length === 0 ? (
        <section className="premium-card px-6 py-20 text-center">
          <CreditCard className="mx-auto h-10 w-10 text-[var(--retail-gold)]" />

          <h2 className="mt-6 text-[52px] font-black leading-[0.86] tracking-[-0.09em]">
            No payments found.
          </h2>

          <p className="mx-auto mt-4 max-w-[420px] text-sm font-bold leading-snug text-[var(--retail-muted)]">
            Try another search term or payment filter.
          </p>
        </section>
      ) : null}
    </AdminShell>
  );
}
