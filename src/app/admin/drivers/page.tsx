"use client";

import { Plus, Search, Truck, UserRound } from "lucide-react";
import { useMemo, useState } from "react";
import { AdminShell } from "@/components/admin/admin-shell";
import { AdminDriverCard } from "@/components/admin/drivers/admin-driver-card";
import { AssignDriverPanel } from "@/components/admin/drivers/assign-driver-panel";
import { CreateDriverForm } from "@/components/admin/drivers/create-driver-form";
import { useAdminDrivers } from "@/hooks/use-admin-drivers";

const driverFilters = ["ALL", "ACTIVE", "DISABLED", "SUSPENDED"] as const;

export default function AdminDriversPage() {
  const { data: drivers = [], isLoading } = useAdminDrivers();

  const [search, setSearch] = useState("");
  const [selectedStatus, setSelectedStatus] =
    useState<(typeof driverFilters)[number]>("ALL");
  const [showCreateForm, setShowCreateForm] = useState(false);

  const filteredDrivers = useMemo(() => {
    const searchValue = search.toLowerCase().trim();

    return drivers.filter((driver) => {
      const statusMatches =
        selectedStatus === "ALL" || driver.status === selectedStatus;

      const searchMatches =
        searchValue.length === 0 ||
        driver.firstName.toLowerCase().includes(searchValue) ||
        driver.lastName.toLowerCase().includes(searchValue) ||
        driver.email.toLowerCase().includes(searchValue) ||
        (driver.phone ?? "").toLowerCase().includes(searchValue);

      return statusMatches && searchMatches;
    });
  }, [drivers, search, selectedStatus]);

  const activeDrivers = drivers.filter((driver) => driver.status === "ACTIVE");
  const disabledDrivers = drivers.filter(
    (driver) => driver.status === "DISABLED",
  );

  return (
    <AdminShell>
      <header className="mb-10 border-b border-[var(--retail-line)] pb-8">
        <div className="flex flex-wrap items-start justify-between gap-5">
          <div>
            <p className="premium-eyebrow">Delivery team</p>

            <h1 className="mt-3 text-[58px] font-black leading-[0.84] tracking-[-0.09em] text-[var(--retail-black)] md:text-[96px]">
              Drivers
            </h1>

            <p className="mt-5 max-w-[760px] text-base font-bold leading-snug text-[var(--retail-muted)]">
              Manage driver accounts, delivery access and order assignments.
            </p>
          </div>

          <button
            onClick={() => setShowCreateForm((value) => !value)}
            className="premium-button-dark flex h-14 items-center gap-2 px-6 text-sm"
          >
            <Plus className="h-4 w-4" />
            {showCreateForm ? "Close form" : "New driver"}
          </button>
        </div>
      </header>

      <section className="mb-6 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <article className="premium-card p-5">
          <Truck className="h-6 w-6 text-[var(--retail-gold)]" />
          <p className="mt-8 text-[11px] font-black uppercase tracking-[0.16em] text-[var(--retail-muted)]">
            Total drivers
          </p>
          <h2 className="mt-2 text-[48px] font-black leading-none tracking-[-0.08em]">
            {isLoading ? "—" : drivers.length}
          </h2>
        </article>

        <article className="premium-card p-5">
          <UserRound className="h-6 w-6 text-[var(--retail-gold)]" />
          <p className="mt-8 text-[11px] font-black uppercase tracking-[0.16em] text-[var(--retail-muted)]">
            Active
          </p>
          <h2 className="mt-2 text-[48px] font-black leading-none tracking-[-0.08em]">
            {isLoading ? "—" : activeDrivers.length}
          </h2>
        </article>

        <article className="premium-card p-5">
          <Truck className="h-6 w-6 text-[var(--retail-gold)]" />
          <p className="mt-8 text-[11px] font-black uppercase tracking-[0.16em] text-[var(--retail-muted)]">
            Disabled
          </p>
          <h2 className="mt-2 text-[48px] font-black leading-none tracking-[-0.08em]">
            {isLoading ? "—" : disabledDrivers.length}
          </h2>
        </article>

        <article className="premium-card-dark p-5">
          <Truck className="h-6 w-6 text-[var(--retail-gold)]" />
          <p className="mt-8 text-[11px] font-black uppercase tracking-[0.16em] text-white/50">
            Payment flow
          </p>
          <h2 className="mt-2 text-[38px] font-black leading-none tracking-[-0.08em]">
            Tap
          </h2>
        </article>
      </section>

      {showCreateForm ? (
        <section className="mb-8">
          <CreateDriverForm />
        </section>
      ) : null}

      <section className="mb-8 grid gap-6 xl:grid-cols-[1fr_420px]">
        <div>
          <div className="mb-8">
            <div className="frameless-search-wrap flex h-14 items-center gap-4 bg-transparent">
              <Search className="h-5 w-5 shrink-0 text-[var(--retail-muted)]" />

              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search drivers..."
                className="frameless-search-input h-full w-full text-[16px] font-bold text-[var(--retail-black)] placeholder:text-[var(--retail-muted)]"
              />
            </div>

            <div className="app-scrollbar mt-5 flex gap-8 overflow-x-auto border-y border-[var(--retail-line)] py-4">
              {driverFilters.map((status) => (
                <button
                  key={status}
                  onClick={() => setSelectedStatus(status)}
                  className={`shrink-0 text-[12px] font-black uppercase tracking-[0.13em] transition ${
                    selectedStatus === status
                      ? "text-[var(--retail-gold)]"
                      : "text-[var(--retail-muted)] hover:text-[var(--retail-black)]"
                  }`}
                >
                  {status}
                </button>
              ))}
            </div>
          </div>

          {isLoading ? (
            <div className="space-y-4">
              {[0, 1, 2].map((item) => (
                <div
                  key={item}
                  className="h-64 animate-pulse border border-[var(--retail-line)] bg-white"
                />
              ))}
            </div>
          ) : null}

          {!isLoading && filteredDrivers.length > 0 ? (
            <div className="space-y-4">
              {filteredDrivers.map((driver) => (
                <AdminDriverCard key={driver.id} driver={driver} />
              ))}
            </div>
          ) : null}

          {!isLoading && filteredDrivers.length === 0 ? (
            <section className="premium-card px-6 py-20 text-center">
              <Truck className="mx-auto h-10 w-10 text-[var(--retail-gold)]" />

              <h2 className="mt-6 text-[52px] font-black leading-[0.86] tracking-[-0.09em]">
                No drivers found.
              </h2>

              <p className="mx-auto mt-4 max-w-[420px] text-sm font-bold leading-snug text-[var(--retail-muted)]">
                Create a driver or adjust your search/filter.
              </p>
            </section>
          ) : null}
        </div>

        <aside className="xl:sticky xl:top-6 xl:h-fit">
          <AssignDriverPanel />
        </aside>
      </section>
    </AdminShell>
  );
}
