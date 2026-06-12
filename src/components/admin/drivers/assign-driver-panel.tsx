"use client";

import { FormEvent, useMemo, useState } from "react";
import { PackageCheck, Truck } from "lucide-react";
import { useAdminOrders } from "@/hooks/use-admin-orders";
import {
  useAdminDrivers,
  useAssignDriverToOrder,
} from "@/hooks/use-admin-drivers";
import { PremiumSelect } from "@/components/ui/premium-select";

const closedStatuses = [
  "DELIVERED",
  "COLLECTED",
  "CANCELLED",
  "DELIVERY_FAILED",
];

export function AssignDriverPanel({
  fixedOrderId,
  fixedOrderLabel,
}: {
  fixedOrderId?: string;
  fixedOrderLabel?: string;
}) {
  const { data: orders = [] } = useAdminOrders();
  const { data: drivers = [] } = useAdminDrivers();
  const assignDriver = useAssignDriverToOrder();

  const [orderId, setOrderId] = useState("");
  const [driverId, setDriverId] = useState("");
  const [note, setNote] = useState("");

  const selectedOrderId = fixedOrderId || orderId;

  const assignableOrders = useMemo(() => {
    return orders.filter((order) => {
      return (
        order.fulfillmentType === "DELIVERY" &&
        !closedStatuses.includes(order.status)
      );
    });
  }, [orders]);

  const activeDrivers = useMemo(() => {
    return drivers.filter((driver) => driver.status === "ACTIVE");
  }, [drivers]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    await assignDriver.mutateAsync({
      orderId: selectedOrderId,
      driverId,
      note: note || "Admin assigned delivery order to driver.",
    });

    setOrderId("");
    setDriverId("");
    setNote("");
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="border border-[var(--retail-charcoal)] bg-[var(--retail-charcoal)] p-5 text-white"
    >
      <div className="flex items-start gap-4">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center border border-white/15">
          <Truck className="h-6 w-6 text-[var(--retail-gold)]" />
        </div>

        <div>
          <p className="text-[11px] font-black uppercase tracking-[0.2em] text-white/50">
            Delivery assignment
          </p>

          <h2 className="mt-3 text-[38px] font-black leading-[0.88] tracking-[-0.08em]">
            Assign driver.
          </h2>

          <p className="mt-4 max-w-[560px] text-sm font-bold leading-snug text-white/60">
            Send this order to an active delivery driver.
          </p>
        </div>
      </div>

      <div className="mt-7 grid gap-4">
        {fixedOrderId ? (
          <div className="border border-white/15 p-4">
            <p className="text-[10px] font-black uppercase tracking-[0.14em] text-white/45">
              Selected order
            </p>

            <p className="mt-2 text-sm font-black">
              {fixedOrderLabel || fixedOrderId}
            </p>
          </div>
        ) : (
          <label>
            <span className="mb-2 block text-[10px] font-black uppercase tracking-[0.14em] text-white/45">
              Delivery order
            </span>

            <PremiumSelect
              name="orderId"
              value={selectedOrderId}
              placeholder="Select order"
              options={assignableOrders.map((order) => ({
                label: `${order.orderNumber} — ${order.customerName}`,
                value: order.id,
              }))}
              onChange={(value: string) => setOrderId(value)}
            />
          </label>
        )}

        <label>
          <span className="mb-2 block text-[10px] font-black uppercase tracking-[0.14em] text-white/45">
            Driver
          </span>

          <PremiumSelect
            name="driverId"
            value={driverId}
            placeholder="Select active driver"
            options={activeDrivers.map((driver) => ({
              label: `${driver.firstName || "Driver"} ${
                driver.lastName || ""
              } • ${driver.email}`.trim(),
              value: driver.id,
            }))}
            onChange={(value: string) => setDriverId(value)}
          />
        </label>

        <label>
          <span className="mb-2 block text-[10px] font-black uppercase tracking-[0.14em] text-white/45">
            Assignment note
          </span>

          <input
            value={note}
            onChange={(event) => setNote(event.target.value)}
            className="h-12 w-full border border-white/15 bg-white px-4 text-sm font-bold text-[var(--retail-black)]"
            placeholder="Example: Driver must collect card machine first."
          />
        </label>
      </div>

      {assignDriver.isError ? (
        <p className="mt-4 border border-red-200 bg-red-50 px-4 py-3 text-sm font-bold text-red-700">
          Could not assign driver.
        </p>
      ) : null}

      {assignDriver.isSuccess ? (
        <p className="mt-4 border border-green-200 bg-green-50 px-4 py-3 text-sm font-bold text-green-700">
          Driver assigned to order.
        </p>
      ) : null}

      <button
        disabled={
          assignDriver.isPending ||
          !selectedOrderId ||
          !driverId ||
          activeDrivers.length === 0
        }
        className="premium-button-gold mt-5 flex h-14 w-full items-center justify-center gap-2 text-sm disabled:opacity-50"
      >
        <PackageCheck className="h-5 w-5" />
        {assignDriver.isPending ? "Assigning..." : "Assign delivery"}
      </button>
    </form>
  );
}
