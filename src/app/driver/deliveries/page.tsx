"use client";

import { FormEvent, useMemo, useState } from "react";
import {
  CheckCircle2,
  CreditCard,
  LogOut,
  MapPin,
  PackageCheck,
  Phone,
  ReceiptText,
  Search,
  Truck,
  XCircle,
} from "lucide-react";
import { useRouter } from "next/navigation";
import {
  useConfirmDriverPayment,
  useDriverDeliveries,
  useUpdateDriverDeliveryStatus,
} from "@/hooks/use-driver-deliveries";
import { useDriverAuthStore } from "@/store/driver-auth-store";
import { formatMoney } from "@/lib/format-money";
import { DriverDelivery } from "@/types/driver";

const filters = [
  "ALL",
  "OUT_FOR_DELIVERY",
  "DELIVERED",
  "DELIVERY_FAILED",
] as const;

function statusClass(status: string) {
  if (status === "DELIVERED") return "bg-green-100 text-green-800";
  if (status === "DELIVERY_FAILED") return "bg-red-100 text-red-800";
  return "bg-[var(--retail-gold)] text-white";
}

function DriverDeliveryCard({ delivery }: { delivery: DriverDelivery }) {
  const updateStatus = useUpdateDriverDeliveryStatus();
  const confirmPayment = useConfirmDriverPayment();

  const [paymentReference, setPaymentReference] = useState(
    `TAP-${delivery.orderNumber}`,
  );
  const [paymentNote, setPaymentNote] = useState("");
  const [failedReason, setFailedReason] = useState("");

  const isPaid = delivery.paymentStatus === "PAID";
  const isClosed =
    delivery.status === "DELIVERED" ||
    delivery.status === "DELIVERY_FAILED" ||
    delivery.status === "CANCELLED";

  async function handleConfirmPayment(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    await confirmPayment.mutateAsync({
      orderId: delivery.id,
      method: "TAP_ON_DELIVERY",
      reference: paymentReference || `TAP-${delivery.orderNumber}`,
      note: paymentNote || "Driver confirmed tap-on-delivery payment.",
    });
  }

  async function markDelivered() {
    await updateStatus.mutateAsync({
      orderId: delivery.id,
      status: "DELIVERED",
      note: "Driver marked order as delivered.",
    });
  }

  async function markFailed(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    await updateStatus.mutateAsync({
      orderId: delivery.id,
      status: "DELIVERY_FAILED",
      failedReason: failedReason || "Delivery failed.",
      note: failedReason || "Delivery failed.",
    });

    setFailedReason("");
  }

  return (
    <article className="border border-[var(--retail-line)] bg-white p-5 transition hover:border-[var(--retail-black)]">
      <div className="flex flex-wrap gap-2">
        <span
          className={`px-3 py-1 text-[10px] font-black uppercase tracking-[0.12em] ${statusClass(
            delivery.status,
          )}`}
        >
          {delivery.status.replaceAll("_", " ")}
        </span>

        <span
          className={`px-3 py-1 text-[10px] font-black uppercase tracking-[0.12em] ${
            isPaid
              ? "bg-green-100 text-green-800"
              : "bg-[var(--retail-charcoal)] text-white"
          }`}
        >
          {delivery.paymentStatus}
        </span>

        <span className="border border-[var(--retail-line)] bg-white px-3 py-1 text-[10px] font-black uppercase tracking-[0.12em] text-[var(--retail-muted)]">
          {delivery.fulfillmentType}
        </span>
      </div>

      <div className="mt-5 grid gap-5 xl:grid-cols-[1fr_360px]">
        <div>
          <h2 className="text-[40px] font-black leading-[0.88] tracking-[-0.08em] text-[var(--retail-black)] md:text-[56px]">
            {delivery.orderNumber}
          </h2>

          <p className="mt-3 text-sm font-black text-[var(--retail-black)]">
            {delivery.customerName}
          </p>

          <div className="mt-5 grid gap-3 md:grid-cols-2">
            <div className="flex items-center gap-3 border border-[var(--retail-line)] p-4">
              <Phone className="h-5 w-5 text-[var(--retail-gold)]" />
              <p className="truncate text-sm font-black">
                {delivery.customerPhone}
              </p>
            </div>

            <div className="flex items-center gap-3 border border-[var(--retail-line)] p-4">
              <ReceiptText className="h-5 w-5 text-[var(--retail-gold)]" />
              <p className="truncate text-sm font-black">
                {formatMoney(delivery.totalCents)}
              </p>
            </div>
          </div>

          <div className="mt-3 border border-[var(--retail-line)] p-4">
            <MapPin className="h-5 w-5 text-[var(--retail-gold)]" />

            {delivery.fulfillmentType === "DELIVERY" ? (
              <>
                <p className="mt-3 text-sm font-black leading-snug">
                  {delivery.deliveryAddressLine1}
                  {delivery.deliveryAddressLine2
                    ? `, ${delivery.deliveryAddressLine2}`
                    : ""}
                </p>

                <p className="mt-2 text-sm font-bold text-[var(--retail-muted)]">
                  {delivery.deliveryCity}, {delivery.deliveryProvince},{" "}
                  {delivery.deliveryPostalCode}
                </p>

                {delivery.deliveryInstructions ? (
                  <p className="mt-3 text-xs font-black uppercase tracking-[0.12em] text-[var(--retail-gold)]">
                    {delivery.deliveryInstructions}
                  </p>
                ) : null}
              </>
            ) : (
              <p className="mt-3 text-sm font-bold text-[var(--retail-muted)]">
                Pickup order. No delivery address.
              </p>
            )}
          </div>

          <div className="mt-5 space-y-3">
            {delivery.items.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between gap-4 border border-[var(--retail-line)] p-4"
              >
                <div>
                  <p className="text-sm font-black">{item.productName}</p>
                  <p className="mt-1 text-xs font-bold text-[var(--retail-muted)]">
                    Qty {item.quantity}
                  </p>
                </div>

                <p className="text-sm font-black text-[var(--retail-gold)]">
                  {formatMoney(item.lineTotalCents)}
                </p>
              </div>
            ))}
          </div>
        </div>

        <aside className="border border-[var(--retail-charcoal)] bg-[var(--retail-charcoal)] p-5 text-white">
          <CreditCard className="h-7 w-7 text-[var(--retail-gold)]" />

          <p className="mt-8 text-[11px] font-black uppercase tracking-[0.2em] text-white/50">
            Driver action
          </p>

          <h3 className="mt-4 text-[42px] font-black leading-[0.88] tracking-[-0.08em]">
            Handover flow.
          </h3>

          {!isPaid ? (
            <form onSubmit={handleConfirmPayment} className="mt-6 space-y-3">
              <input
                value={paymentReference}
                onChange={(event) => setPaymentReference(event.target.value)}
                className="h-12 w-full border border-white/15 bg-white px-4 text-sm font-bold text-[var(--retail-black)]"
                placeholder="Payment reference"
              />

              <input
                value={paymentNote}
                onChange={(event) => setPaymentNote(event.target.value)}
                className="h-12 w-full border border-white/15 bg-white px-4 text-sm font-bold text-[var(--retail-black)]"
                placeholder="Payment note optional"
              />

              <button
                disabled={confirmPayment.isPending || isClosed}
                className="premium-button-gold flex h-14 w-full items-center justify-center gap-2 text-xs disabled:opacity-40"
              >
                <CreditCard className="h-4 w-4" />
                {confirmPayment.isPending
                  ? "Confirming..."
                  : "Confirm tap payment"}
              </button>
            </form>
          ) : (
            <div className="mt-6 border border-green-300 bg-green-50 p-4 text-green-800">
              <CheckCircle2 className="h-6 w-6" />
              <p className="mt-3 text-sm font-black">Payment confirmed.</p>
            </div>
          )}

          <div className="mt-5 border-t border-white/15 pt-5">
            <button
              type="button"
              onClick={markDelivered}
              disabled={!isPaid || isClosed || updateStatus.isPending}
              className="flex h-14 w-full items-center justify-center gap-2 bg-green-700 text-xs font-black uppercase tracking-[0.12em] text-white disabled:opacity-40"
            >
              <PackageCheck className="h-4 w-4" />
              Mark delivered
            </button>

            <form onSubmit={markFailed} className="mt-3 space-y-3">
              <input
                value={failedReason}
                onChange={(event) => setFailedReason(event.target.value)}
                className="h-12 w-full border border-white/15 bg-white px-4 text-sm font-bold text-[var(--retail-black)]"
                placeholder="Failed reason"
              />

              <button
                disabled={isClosed || updateStatus.isPending}
                className="flex h-14 w-full items-center justify-center gap-2 bg-red-700 text-xs font-black uppercase tracking-[0.12em] text-white disabled:opacity-40"
              >
                <XCircle className="h-4 w-4" />
                Mark failed
              </button>
            </form>
          </div>

          {confirmPayment.isError || updateStatus.isError ? (
            <p className="mt-4 border border-red-200 bg-red-50 px-4 py-3 text-xs font-bold text-red-700">
              Action failed. Check backend route or order status.
            </p>
          ) : null}
        </aside>
      </div>
    </article>
  );
}

export default function DriverDeliveriesPage() {
  const router = useRouter();
  const logoutDriver = useDriverAuthStore((state) => state.logoutDriver);
  const driver = useDriverAuthStore((state) => state.driver);

  const { data: deliveries = [], isLoading } = useDriverDeliveries();

  const [search, setSearch] = useState("");
  const [selectedFilter, setSelectedFilter] =
    useState<(typeof filters)[number]>("ALL");

  const activeDeliveries = deliveries.filter((delivery) =>
    ["CONFIRMED", "PACKING", "OUT_FOR_DELIVERY"].includes(delivery.status),
  );

  const deliveredDeliveries = deliveries.filter(
    (delivery) => delivery.status === "DELIVERED",
  );

  const unpaidDeliveries = deliveries.filter(
    (delivery) => delivery.paymentStatus !== "PAID",
  );

  const filteredDeliveries = useMemo(() => {
    const searchValue = search.toLowerCase().trim();

    return deliveries.filter((delivery) => {
      const filterMatches =
        selectedFilter === "ALL" || delivery.status === selectedFilter;

      const searchMatches =
        searchValue.length === 0 ||
        delivery.orderNumber.toLowerCase().includes(searchValue) ||
        delivery.customerName.toLowerCase().includes(searchValue) ||
        delivery.customerPhone.toLowerCase().includes(searchValue) ||
        delivery.deliveryCity?.toLowerCase().includes(searchValue);

      return filterMatches && searchMatches;
    });
  }, [deliveries, search, selectedFilter]);

  function handleLogout() {
    logoutDriver();
    router.push("/driver/login");
  }

  return (
    <main className="premium-page">
      <div className="premium-container">
        <header className="mb-10 border-b border-[var(--retail-line)] pb-8">
          <div className="flex items-start justify-between gap-5">
            <div>
              <p className="premium-eyebrow">Driver console</p>

              <h1 className="mt-3 text-[54px] font-black leading-[0.84] tracking-[-0.09em] text-[var(--retail-black)] md:text-[88px]">
                Deliveries
              </h1>

              <p className="mt-5 max-w-[720px] text-base font-bold leading-snug text-[var(--retail-muted)]">
                Confirm tap payment, complete handover and update delivery
                status.
              </p>
            </div>

            <button
              onClick={handleLogout}
              className="flex h-12 w-12 shrink-0 items-center justify-center border border-[var(--retail-line)] bg-white transition hover:border-[var(--retail-black)]"
            >
              <LogOut className="h-5 w-5" />
            </button>
          </div>

          <p className="mt-5 text-sm font-black text-[var(--retail-muted)]">
            Logged in as {driver?.firstName || "Driver"}
          </p>
        </header>

        <section className="mb-6 grid gap-4 md:grid-cols-3">
          <article className="premium-card p-5">
            <Truck className="h-6 w-6 text-[var(--retail-gold)]" />
            <p className="mt-8 text-[11px] font-black uppercase tracking-[0.16em] text-[var(--retail-muted)]">
              Active
            </p>
            <h2 className="mt-2 text-[48px] font-black leading-none tracking-[-0.08em]">
              {isLoading ? "—" : activeDeliveries.length}
            </h2>
          </article>

          <article className="premium-card p-5">
            <CreditCard className="h-6 w-6 text-[var(--retail-gold)]" />
            <p className="mt-8 text-[11px] font-black uppercase tracking-[0.16em] text-[var(--retail-muted)]">
              Unpaid
            </p>
            <h2 className="mt-2 text-[48px] font-black leading-none tracking-[-0.08em]">
              {isLoading ? "—" : unpaidDeliveries.length}
            </h2>
          </article>

          <article className="premium-card-dark p-5">
            <CheckCircle2 className="h-6 w-6 text-[var(--retail-gold)]" />
            <p className="mt-8 text-[11px] font-black uppercase tracking-[0.16em] text-white/50">
              Delivered
            </p>
            <h2 className="mt-2 text-[48px] font-black leading-none tracking-[-0.08em]">
              {isLoading ? "—" : deliveredDeliveries.length}
            </h2>
          </article>
        </section>

        <section className="mb-8 grid gap-5 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <div className="frameless-search-wrap flex h-14 items-center gap-4 bg-transparent">
              <Search className="h-5 w-5 shrink-0 text-[var(--retail-muted)]" />

              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search order, customer, phone, city..."
                className="frameless-search-input h-full w-full text-[16px] font-bold text-[var(--retail-black)] placeholder:text-[var(--retail-muted)]"
              />
            </div>
          </div>

          <div className="app-scrollbar flex gap-8 overflow-x-auto border-y border-[var(--retail-line)] py-4">
            {filters.map((filter) => (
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
          <div className="space-y-4">
            {[0, 1].map((item) => (
              <div
                key={item}
                className="h-96 animate-pulse border border-[var(--retail-line)] bg-white"
              />
            ))}
          </div>
        ) : null}

        {!isLoading && filteredDeliveries.length > 0 ? (
          <section className="space-y-4">
            {filteredDeliveries.map((delivery) => (
              <DriverDeliveryCard key={delivery.id} delivery={delivery} />
            ))}
          </section>
        ) : null}

        {!isLoading && filteredDeliveries.length === 0 ? (
          <section className="premium-card px-6 py-20 text-center">
            <Truck className="mx-auto h-10 w-10 text-[var(--retail-gold)]" />

            <h2 className="mt-6 text-[52px] font-black leading-[0.86] tracking-[-0.09em]">
              No deliveries found.
            </h2>

            <p className="mx-auto mt-4 max-w-[420px] text-sm font-bold leading-snug text-[var(--retail-muted)]">
              Assigned deliveries will appear here once admin assigns an order
              to you.
            </p>
          </section>
        ) : null}
      </div>
    </main>
  );
}
