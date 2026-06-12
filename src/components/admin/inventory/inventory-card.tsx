"use client";

import { FormEvent, useState } from "react";
import { AlertTriangle, Boxes, PackageCheck } from "lucide-react";
import { InventoryItem } from "@/types/admin-inventory";
import { useUpdateInventory } from "@/hooks/use-admin-inventory";
import { cn } from "@/lib/cn";

function getInventoryStatus(item: InventoryItem) {
  const available = item.quantityOnHand - item.quantityReserved;

  if (!item.isAvailable || available <= 0) {
    return {
      label: "Out of stock",
      className: "bg-red-100 text-red-700",
    };
  }

  if (available <= item.lowStockThreshold) {
    return {
      label: "Low stock",
      className: "bg-[var(--gold-soft)] text-[var(--text-main)]",
    };
  }

  return {
    label: "In stock",
    className: "bg-green-100 text-green-700",
  };
}

export function InventoryCard({ item }: { item: InventoryItem }) {
  const updateInventory = useUpdateInventory();

  const [quantityOnHand, setQuantityOnHand] = useState(
    String(item.quantityOnHand),
  );
  const [lowStockThreshold, setLowStockThreshold] = useState(
    String(item.lowStockThreshold),
  );
  const [isAvailable, setIsAvailable] = useState(item.isAvailable);
  const [note, setNote] = useState("");

  const availableQuantity = item.quantityOnHand - item.quantityReserved;
  const status = getInventoryStatus(item);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    await updateInventory.mutateAsync({
      inventoryId: item.id,
      quantityOnHand: Number(quantityOnHand),
      quantityReserved: item.quantityReserved,
      lowStockThreshold: Number(lowStockThreshold),
      isAvailable,
      note: note || "Admin updated inventory.",
    });

    setNote("");
  }

  return (
    <article className="border border-[var(--border-soft)] bg-white p-5 shadow-none">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="min-w-0">
          <span
            className={cn(
              "inline-flex rounded-full px-3 py-1 text-[10px] font-black uppercase tracking-[0.1em]",
              status.className,
            )}
          >
            {status.label}
          </span>

          <h3 className="mt-4 text-[28px] font-black leading-none tracking-[-0.07em] text-[var(--text-main)]">
            {item.product.name}
          </h3>

          <p className="mt-2 text-sm font-bold text-[var(--text-muted)]">
            {item.product.sku || "No SKU"} • {item.product.productType}
          </p>
        </div>

        {availableQuantity <= item.lowStockThreshold ? (
          <div className="flex h-11 w-11 items-center justify-center bg-[var(--gold)] text-white">
            <AlertTriangle className="h-5 w-5" />
          </div>
        ) : (
          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-green-100 text-green-700">
            <PackageCheck className="h-5 w-5" />
          </div>
        )}
      </div>

      <div className="mt-5 grid grid-cols-3 gap-3">
        <div className="rounded-[20px] bg-[var(--app-bg-soft)] p-4">
          <Boxes className="h-5 w-5 text-[var(--olive-dark)]" />
          <p className="mt-2 text-[10px] font-black uppercase text-[var(--text-muted)]">
            On hand
          </p>
          <p className="mt-1 text-xl font-black">{item.quantityOnHand}</p>
        </div>

        <div className="rounded-[20px] bg-[var(--app-bg-soft)] p-4">
          <Boxes className="h-5 w-5 text-[var(--olive-dark)]" />
          <p className="mt-2 text-[10px] font-black uppercase text-[var(--text-muted)]">
            Reserved
          </p>
          <p className="mt-1 text-xl font-black">{item.quantityReserved}</p>
        </div>

        <div className="rounded-[20px] bg-[var(--app-bg-soft)] p-4">
          <Boxes className="h-5 w-5 text-[var(--olive-dark)]" />
          <p className="mt-2 text-[10px] font-black uppercase text-[var(--text-muted)]">
            Available
          </p>
          <p className="mt-1 text-xl font-black">{availableQuantity}</p>
        </div>
      </div>

      <form
        onSubmit={handleSubmit}
        className="mt-5 rounded-[24px] bg-[var(--app-bg-soft)] p-4"
      >
        <p className="text-xs font-black uppercase tracking-[0.14em] text-[var(--olive-dark)]">
          Adjust inventory
        </p>

        <div className="mt-3 grid gap-3 md:grid-cols-2">
          <label className="block">
            <span className="mb-2 block text-[10px] font-black uppercase tracking-[0.12em] text-[var(--olive-dark)]">
              Quantity on hand
            </span>
            <input
              value={quantityOnHand}
              onChange={(event) => setQuantityOnHand(event.target.value)}
              type="number"
              min="0"
              className="h-12 w-full rounded-[18px] bg-white px-4 text-sm font-black outline-none"
            />
          </label>

          <label className="block">
            <span className="mb-2 block text-[10px] font-black uppercase tracking-[0.12em] text-[var(--olive-dark)]">
              Low stock threshold
            </span>
            <input
              value={lowStockThreshold}
              onChange={(event) => setLowStockThreshold(event.target.value)}
              type="number"
              min="0"
              className="h-12 w-full rounded-[18px] bg-white px-4 text-sm font-black outline-none"
            />
          </label>

          <label className="flex items-center justify-between gap-4 rounded-[18px] bg-white px-4 py-3 md:col-span-2">
            <span className="text-sm font-black">Product available</span>
            <input
              type="checkbox"
              checked={isAvailable}
              onChange={(event) => setIsAvailable(event.target.checked)}
              className="h-5 w-5 accent-[var(--yellow)]"
            />
          </label>

          <input
            value={note}
            onChange={(event) => setNote(event.target.value)}
            placeholder="Inventory note"
            className="h-12 rounded-[18px] bg-white px-4 text-sm font-bold outline-none md:col-span-2"
          />
        </div>

        <button
          disabled={updateInventory.isPending}
          className="mt-3 w-full bg-[#242424] px-5 py-3 text-sm font-black text-white disabled:opacity-50"
        >
          {updateInventory.isPending ? "Saving..." : "Save inventory"}
        </button>
      </form>
    </article>
  );
}
