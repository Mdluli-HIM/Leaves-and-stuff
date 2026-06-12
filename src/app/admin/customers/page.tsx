"use client";

import {
  Search,
  ShoppingBag,
  UserRound,
  UsersRound,
  WalletCards,
} from "lucide-react";
import { useMemo, useState } from "react";
import { AdminShell } from "@/components/admin/admin-shell";
import { AdminCustomerCard } from "@/components/admin/customers/admin-customer-card";
import { buildAdminCustomers } from "@/lib/admin/customer-analytics";
import { formatMoney } from "@/lib/format-money";
import { useAdminOrders } from "@/hooks/use-admin-orders";

const customerFilters = ["ALL", "REPEAT", "NEW", "UNPAID", "PAID"] as const;

export default function AdminCustomersPage() {
  const { data: orders = [], isLoading } = useAdminOrders();

  const [search, setSearch] = useState("");
  const [selectedFilter, setSelectedFilter] =
    useState<(typeof customerFilters)[number]>("ALL");

  const customers = useMemo(() => buildAdminCustomers(orders), [orders]);

  const repeatCustomers = customers.filter(
    (customer) => customer.totalOrders > 1,
  );

  const newCustomers = customers.filter(
    (customer) => customer.totalOrders === 1,
  );

  const totalPaidSpendCents = customers.reduce(
    (sum, customer) => sum + customer.paidSpendCents,
    0,
  );

  const unpaidExposureCents = customers.reduce(
    (sum, customer) => sum + customer.unpaidValueCents,
    0,
  );

  const filteredCustomers = useMemo(() => {
    const searchValue = search.toLowerCase().trim();

    return customers.filter((customer) => {
      const filterMatches =
        selectedFilter === "ALL" ||
        (selectedFilter === "REPEAT" && customer.totalOrders > 1) ||
        (selectedFilter === "NEW" && customer.totalOrders === 1) ||
        (selectedFilter === "UNPAID" && customer.unpaidOrders > 0) ||
        (selectedFilter === "PAID" && customer.paidOrders > 0);

      const searchMatches =
        searchValue.length === 0 ||
        customer.name.toLowerCase().includes(searchValue) ||
        customer.email.toLowerCase().includes(searchValue) ||
        customer.phone.toLowerCase().includes(searchValue) ||
        customer.cities.some((city) =>
          city.toLowerCase().includes(searchValue),
        );

      return filterMatches && searchMatches;
    });
  }, [customers, search, selectedFilter]);

  return (
    <AdminShell>
      <header className="mb-10 border-b border-[var(--retail-line)] pb-8">
        <p className="premium-eyebrow">Customer insights</p>

        <div className="mt-3 grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
          <div>
            <h1 className="text-[58px] font-black leading-[0.84] tracking-[-0.09em] text-[var(--retail-black)] md:text-[96px]">
              Customers
            </h1>

            <p className="mt-5 max-w-[720px] text-base font-bold leading-snug text-[var(--retail-muted)]">
              Understand spend, repeat behaviour, unpaid exposure and customer
              order history from your sales data.
            </p>
          </div>

          <div>
            <div className="frameless-search-wrap flex h-14 items-center gap-4 bg-transparent">
              <Search className="h-5 w-5 shrink-0 text-[var(--retail-muted)]" />

              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search customer, email, phone, city..."
                className="frameless-search-input h-full w-full text-[16px] font-bold text-[var(--retail-black)] placeholder:text-[var(--retail-muted)]"
              />
            </div>

            <p className="mt-4 max-w-[560px] text-[13px] font-bold leading-snug text-[var(--retail-muted)]">
              Search by name, email, phone number or delivery city.
            </p>
          </div>
        </div>
      </header>

      <section className="mb-6 grid gap-4 md:grid-cols-2 xl:grid-cols-5">
        <article className="premium-card p-5">
          <UsersRound className="h-6 w-6 text-[var(--retail-gold)]" />
          <p className="mt-8 text-[11px] font-black uppercase tracking-[0.16em] text-[var(--retail-muted)]">
            Customers
          </p>
          <h2 className="mt-2 text-[48px] font-black leading-none tracking-[-0.08em]">
            {isLoading ? "—" : customers.length}
          </h2>
        </article>

        <article className="premium-card p-5">
          <UserRound className="h-6 w-6 text-[var(--retail-gold)]" />
          <p className="mt-8 text-[11px] font-black uppercase tracking-[0.16em] text-[var(--retail-muted)]">
            Repeat
          </p>
          <h2 className="mt-2 text-[48px] font-black leading-none tracking-[-0.08em]">
            {isLoading ? "—" : repeatCustomers.length}
          </h2>
        </article>

        <article className="premium-card p-5">
          <ShoppingBag className="h-6 w-6 text-[var(--retail-gold)]" />
          <p className="mt-8 text-[11px] font-black uppercase tracking-[0.16em] text-[var(--retail-muted)]">
            New
          </p>
          <h2 className="mt-2 text-[48px] font-black leading-none tracking-[-0.08em]">
            {isLoading ? "—" : newCustomers.length}
          </h2>
        </article>

        <article className="premium-card p-5">
          <WalletCards className="h-6 w-6 text-[var(--retail-gold)]" />
          <p className="mt-8 text-[11px] font-black uppercase tracking-[0.16em] text-[var(--retail-muted)]">
            Paid spend
          </p>
          <h2 className="mt-2 text-[30px] font-black leading-none tracking-[-0.08em]">
            {isLoading ? "—" : formatMoney(totalPaidSpendCents)}
          </h2>
        </article>

        <article className="premium-card-dark p-5">
          <WalletCards className="h-6 w-6 text-[var(--retail-gold)]" />
          <p className="mt-8 text-[11px] font-black uppercase tracking-[0.16em] text-white/50">
            Unpaid exposure
          </p>
          <h2 className="mt-2 text-[30px] font-black leading-none tracking-[-0.08em]">
            {isLoading ? "—" : formatMoney(unpaidExposureCents)}
          </h2>
        </article>
      </section>

      <section className="premium-section-line mb-8 py-4">
        <div className="app-scrollbar flex gap-8 overflow-x-auto">
          {customerFilters.map((filter) => (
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

      {!isLoading && filteredCustomers.length > 0 ? (
        <section className="space-y-4">
          {filteredCustomers.map((customer) => (
            <AdminCustomerCard key={customer.id} customer={customer} />
          ))}
        </section>
      ) : null}

      {!isLoading && filteredCustomers.length === 0 ? (
        <section className="premium-card px-6 py-20 text-center">
          <UsersRound className="mx-auto h-10 w-10 text-[var(--retail-gold)]" />

          <h2 className="mt-6 text-[52px] font-black leading-[0.86] tracking-[-0.09em]">
            No customers found.
          </h2>

          <p className="mx-auto mt-4 max-w-[420px] text-sm font-bold leading-snug text-[var(--retail-muted)]">
            Customers will appear here once orders are created.
          </p>
        </section>
      ) : null}
    </AdminShell>
  );
}
