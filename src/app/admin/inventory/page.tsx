"use client";

import Image from "next/image";
import {
  Archive,
  Boxes,
  PackageCheck,
  Search,
  TrendingDown,
} from "lucide-react";
import { FormEvent, useMemo, useState } from "react";
import { AdminShell } from "@/components/admin/admin-shell";
import { PremiumSelect } from "@/components/ui/premium-select";
import {
  useAdjustProductInventory,
  useAdminInventory,
  useStockMovements,
  useUpdateInventory,
} from "@/hooks/use-admin-inventory";
import { AdminInventoryItem } from "@/types/admin-inventory";

const inventoryFilters = ["ALL", "AVAILABLE", "LOW_STOCK", "SOLD_OUT"] as const;

type InventoryFilter = (typeof inventoryFilters)[number];

type StockAdjustmentType = "RESTOCK" | "ADJUSTMENT" | "DAMAGE" | "LOSS";

function getProductImage(item: AdminInventoryItem) {
  return (
    item.product.images?.find((image) => image.isPrimary)?.url ||
    item.product.images?.[0]?.url ||
    "https://images.unsplash.com/photo-1603909223429-69bb7101f420?q=80&w=1200"
  );
}

function getStockStatus(item: AdminInventoryItem) {
  const available = item.quantityOnHand - item.quantityReserved;

  if (!item.isAvailable || available <= 0) return "SOLD_OUT";
  if (available <= item.lowStockThreshold) return "LOW_STOCK";

  return "AVAILABLE";
}

function getStockBadgeClass(status: string) {
  if (status === "AVAILABLE") {
    return "border border-[var(--retail-line)] bg-white text-[var(--retail-black)]";
  }

  if (status === "LOW_STOCK") {
    return "bg-[var(--retail-gold)] text-white";
  }

  return "bg-[var(--retail-charcoal)] text-white";
}

function InventoryCard({ item }: { item: AdminInventoryItem }) {
  const updateInventory = useUpdateInventory();
  const adjustInventory = useAdjustProductInventory();

  const available = item.quantityOnHand - item.quantityReserved;
  const stockStatus = getStockStatus(item);

  const [quantityOnHand, setQuantityOnHand] = useState(item.quantityOnHand);
  const [quantityReserved, setQuantityReserved] = useState(
    item.quantityReserved,
  );
  const [lowStockThreshold, setLowStockThreshold] = useState(
    item.lowStockThreshold,
  );
  const [isAvailable, setIsAvailable] = useState(item.isAvailable);

  const [adjustType, setAdjustType] = useState<StockAdjustmentType>("RESTOCK");
  const [adjustQuantity, setAdjustQuantity] = useState(1);
  const [adjustNote, setAdjustNote] = useState("");

  async function handleUpdate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    await updateInventory.mutateAsync({
      inventoryId: item.id,
      quantityOnHand,
      quantityReserved,
      lowStockThreshold,
      isAvailable,
    });
  }

  async function handleAdjustment(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    await adjustInventory.mutateAsync({
      productId: item.productId,
      quantity: adjustQuantity,
      type: adjustType,
      note:
        adjustNote ||
        `Admin ${adjustType.toLowerCase().replaceAll("_", " ")} stock.`,
    });

    setAdjustQuantity(1);
    setAdjustNote("");
  }

  return (
    <article className="grid gap-5 border border-[var(--retail-line)] bg-white p-4 transition hover:border-[var(--retail-black)] xl:grid-cols-[180px_1fr_420px]">
      <div className="relative aspect-square overflow-hidden bg-[#efeeeb]">
        <Image
          src={getProductImage(item)}
          alt={item.product.name}
          fill
          sizes="180px"
          className="object-cover"
        />
      </div>

      <div className="min-w-0">
        <div className="flex flex-wrap gap-2">
          <span
            className={`px-3 py-1 text-[10px] font-black uppercase tracking-[0.12em] ${getStockBadgeClass(
              stockStatus,
            )}`}
          >
            {stockStatus.replaceAll("_", " ")}
          </span>

          <span className="bg-[var(--retail-charcoal)] px-3 py-1 text-[10px] font-black uppercase tracking-[0.12em] text-white">
            {item.product.productType}
          </span>

          <span className="border border-[var(--retail-line)] bg-white px-3 py-1 text-[10px] font-black uppercase tracking-[0.12em] text-[var(--retail-muted)]">
            {item.store.name}
          </span>
        </div>

        <h2 className="mt-5 max-w-[760px] text-[34px] font-black leading-[0.9] tracking-[-0.08em] md:text-[44px]">
          {item.product.name}
        </h2>

        <p className="mt-3 max-w-[620px] text-sm font-bold leading-snug text-[var(--retail-muted)]">
          {item.product.shortDescription ||
            item.product.description ||
            "Premium store product inventory."}
        </p>

        <div className="mt-6 grid grid-cols-3 border border-[var(--retail-line)]">
          <div className="border-r border-[var(--retail-line)] p-4">
            <p className="text-[10px] font-black uppercase tracking-[0.14em] text-[var(--retail-muted)]">
              On hand
            </p>

            <p className="mt-2 text-[32px] font-black leading-none tracking-[-0.07em]">
              {item.quantityOnHand}
            </p>
          </div>

          <div className="border-r border-[var(--retail-line)] p-4">
            <p className="text-[10px] font-black uppercase tracking-[0.14em] text-[var(--retail-muted)]">
              Reserved
            </p>

            <p className="mt-2 text-[32px] font-black leading-none tracking-[-0.07em]">
              {item.quantityReserved}
            </p>
          </div>

          <div className="p-4">
            <p className="text-[10px] font-black uppercase tracking-[0.14em] text-[var(--retail-muted)]">
              Available
            </p>

            <p className="mt-2 text-[32px] font-black leading-none tracking-[-0.07em] text-[var(--retail-gold)]">
              {available}
            </p>
          </div>
        </div>
      </div>

      <div className="space-y-4 border-t border-[var(--retail-line)] pt-5 xl:border-l xl:border-t-0 xl:pl-5 xl:pt-0">
        <form onSubmit={handleUpdate} className="space-y-3">
          <p className="text-[11px] font-black uppercase tracking-[0.16em] text-[var(--retail-muted)]">
            Inventory values
          </p>

          <div className="grid grid-cols-3 gap-3">
            <label>
              <span className="mb-1 block text-[10px] font-black uppercase tracking-[0.12em] text-[var(--retail-muted)]">
                Hand
              </span>

              <input
                type="number"
                min="0"
                value={quantityOnHand}
                onChange={(event) =>
                  setQuantityOnHand(Number(event.target.value))
                }
                className="premium-input-soft h-11 w-full px-3 text-sm font-black"
              />
            </label>

            <label>
              <span className="mb-1 block text-[10px] font-black uppercase tracking-[0.12em] text-[var(--retail-muted)]">
                Reserved
              </span>

              <input
                type="number"
                min="0"
                value={quantityReserved}
                onChange={(event) =>
                  setQuantityReserved(Number(event.target.value))
                }
                className="premium-input-soft h-11 w-full px-3 text-sm font-black"
              />
            </label>

            <label>
              <span className="mb-1 block text-[10px] font-black uppercase tracking-[0.12em] text-[var(--retail-muted)]">
                Low
              </span>

              <input
                type="number"
                min="0"
                value={lowStockThreshold}
                onChange={(event) =>
                  setLowStockThreshold(Number(event.target.value))
                }
                className="premium-input-soft h-11 w-full px-3 text-sm font-black"
              />
            </label>
          </div>

          <label className="flex items-center justify-between gap-4 border border-[var(--retail-line)] bg-white p-3">
            <span className="text-xs font-black uppercase tracking-[0.12em] text-[var(--retail-muted)]">
              Sellable
            </span>

            <input
              type="checkbox"
              checked={isAvailable}
              onChange={(event) => setIsAvailable(event.target.checked)}
              className="h-4 w-4 accent-[var(--retail-gold)]"
            />
          </label>

          <button
            disabled={updateInventory.isPending}
            className="premium-button-dark flex h-12 w-full items-center justify-center text-xs disabled:opacity-50"
          >
            {updateInventory.isPending ? "Saving..." : "Save inventory"}
          </button>
        </form>

        <form
          onSubmit={handleAdjustment}
          className="border-t border-[var(--retail-line)] pt-4"
        >
          <p className="text-[11px] font-black uppercase tracking-[0.16em] text-[var(--retail-muted)]">
            Stock adjustment
          </p>

          <div className="mt-3 grid grid-cols-[1fr_90px] gap-3">
            <PremiumSelect
              name="adjustType"
              value={adjustType}
              options={[
                { label: "Restock", value: "RESTOCK" },
                { label: "Manual adjustment", value: "ADJUSTMENT" },
                { label: "Damaged stock", value: "DAMAGE" },
                { label: "Lost stock", value: "LOSS" },
              ]}
              onChange={(value: string) =>
                setAdjustType(value as StockAdjustmentType)
              }
            />

            <input
              type="number"
              min="1"
              value={adjustQuantity}
              onChange={(event) =>
                setAdjustQuantity(Number(event.target.value))
              }
              className="premium-input-soft h-12 px-3 text-sm font-black"
            />
          </div>

          <input
            value={adjustNote}
            onChange={(event) => setAdjustNote(event.target.value)}
            placeholder="Adjustment note"
            className="premium-input-soft mt-3 h-11 w-full px-3 text-xs font-bold"
          />

          <button
            disabled={adjustInventory.isPending}
            className="premium-button-gold mt-3 flex h-12 w-full items-center justify-center text-xs disabled:opacity-50"
          >
            {adjustInventory.isPending ? "Adjusting..." : "Apply adjustment"}
          </button>
        </form>
      </div>
    </article>
  );
}

export default function AdminInventoryPage() {
  const { data: inventory = [], isLoading } = useAdminInventory();
  const { data: movements = [] } = useStockMovements();

  const [search, setSearch] = useState("");
  const [selectedFilter, setSelectedFilter] = useState<InventoryFilter>("ALL");

  const lowStockItems = inventory.filter(
    (item) => getStockStatus(item) === "LOW_STOCK",
  );

  const soldOutItems = inventory.filter(
    (item) => getStockStatus(item) === "SOLD_OUT",
  );

  const totalOnHand = inventory.reduce(
    (sum, item) => sum + item.quantityOnHand,
    0,
  );

  const totalReserved = inventory.reduce(
    (sum, item) => sum + item.quantityReserved,
    0,
  );

  const filteredInventory = useMemo(() => {
    const searchValue = search.toLowerCase().trim();

    return inventory.filter((item) => {
      const status = getStockStatus(item);

      const filterMatches =
        selectedFilter === "ALL" || selectedFilter === status;

      const searchMatches =
        searchValue.length === 0 ||
        item.product.name.toLowerCase().includes(searchValue) ||
        item.product.sku?.toLowerCase().includes(searchValue) ||
        item.product.category?.name?.toLowerCase().includes(searchValue) ||
        item.store.name.toLowerCase().includes(searchValue);

      return filterMatches && searchMatches;
    });
  }, [inventory, search, selectedFilter]);

  return (
    <AdminShell>
      <header className="mb-10 border-b border-[var(--retail-line)] pb-8">
        <p className="premium-eyebrow">Stock control</p>

        <div className="mt-3 grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
          <div>
            <h1 className="text-[58px] font-black leading-[0.84] tracking-[-0.09em] text-[var(--retail-black)] md:text-[96px]">
              Inventory
            </h1>

            <p className="mt-5 max-w-[720px] text-base font-bold leading-snug text-[var(--retail-muted)]">
              Track stock on hand, reserved stock, available stock and low-stock
              risk across the store.
            </p>
          </div>

          <div>
            <div className="frameless-search-wrap flex h-14 items-center gap-4 bg-transparent">
              <Search className="h-5 w-5 shrink-0 text-[var(--retail-muted)]" />

              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search inventory, SKU, store..."
                className="frameless-search-input h-full w-full text-[16px] font-bold text-[var(--retail-black)] placeholder:text-[var(--retail-muted)]"
              />
            </div>

            <p className="mt-4 max-w-[560px] text-[13px] font-bold leading-snug text-[var(--retail-muted)]">
              Search product names, SKU, category or store inventory.
            </p>
          </div>
        </div>
      </header>

      <section className="mb-6 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <article className="premium-card p-5">
          <Boxes className="h-6 w-6 text-[var(--retail-gold)]" />

          <p className="mt-8 text-[11px] font-black uppercase tracking-[0.16em] text-[var(--retail-muted)]">
            On hand
          </p>

          <h2 className="mt-2 text-[48px] font-black leading-none tracking-[-0.08em]">
            {isLoading ? "—" : totalOnHand}
          </h2>
        </article>

        <article className="premium-card p-5">
          <Archive className="h-6 w-6 text-[var(--retail-gold)]" />

          <p className="mt-8 text-[11px] font-black uppercase tracking-[0.16em] text-[var(--retail-muted)]">
            Reserved
          </p>

          <h2 className="mt-2 text-[48px] font-black leading-none tracking-[-0.08em]">
            {isLoading ? "—" : totalReserved}
          </h2>
        </article>

        <article className="premium-card p-5">
          <TrendingDown className="h-6 w-6 text-[var(--retail-gold)]" />

          <p className="mt-8 text-[11px] font-black uppercase tracking-[0.16em] text-[var(--retail-muted)]">
            Low stock
          </p>

          <h2 className="mt-2 text-[48px] font-black leading-none tracking-[-0.08em]">
            {isLoading ? "—" : lowStockItems.length}
          </h2>
        </article>

        <article className="premium-card-dark p-5">
          <PackageCheck className="h-6 w-6 text-[var(--retail-gold)]" />

          <p className="mt-8 text-[11px] font-black uppercase tracking-[0.16em] text-white/50">
            Sold out
          </p>

          <h2 className="mt-2 text-[48px] font-black leading-none tracking-[-0.08em]">
            {isLoading ? "—" : soldOutItems.length}
          </h2>
        </article>
      </section>

      <section className="premium-section-line mb-8 py-4">
        <div className="app-scrollbar flex gap-8 overflow-x-auto">
          {inventoryFilters.map((filter) => (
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
          {[0, 1, 2].map((item) => (
            <div
              key={item}
              className="h-72 animate-pulse border border-[var(--retail-line)] bg-white"
            />
          ))}
        </section>
      ) : null}

      {!isLoading && filteredInventory.length > 0 ? (
        <section className="space-y-4">
          {filteredInventory.map((item) => (
            <InventoryCard key={item.id} item={item} />
          ))}
        </section>
      ) : null}

      {!isLoading && filteredInventory.length === 0 ? (
        <section className="premium-card px-6 py-20 text-center">
          <Boxes className="mx-auto h-10 w-10 text-[var(--retail-gold)]" />

          <h2 className="mt-6 text-[52px] font-black leading-[0.86] tracking-[-0.09em]">
            No inventory found.
          </h2>

          <p className="mx-auto mt-4 max-w-[420px] text-sm font-bold leading-snug text-[var(--retail-muted)]">
            Try another search term or stock filter.
          </p>
        </section>
      ) : null}

      {movements.length > 0 ? (
        <section className="mt-10">
          <div className="mb-5">
            <p className="premium-eyebrow">Stock history</p>

            <h2 className="mt-2 text-[44px] font-black leading-none tracking-[-0.08em]">
              Recent movements
            </h2>
          </div>

          <div className="space-y-3">
            {movements.slice(0, 8).map((movement) => (
              <article
                key={movement.id}
                className="grid gap-4 border border-[var(--retail-line)] bg-white p-4 md:grid-cols-[1fr_auto]"
              >
                <div>
                  <div className="flex flex-wrap gap-2">
                    <span className="bg-[var(--retail-charcoal)] px-3 py-1 text-[10px] font-black uppercase tracking-[0.12em] text-white">
                      {movement.type}
                    </span>

                    <span className="bg-[var(--retail-gold)] px-3 py-1 text-[10px] font-black uppercase tracking-[0.12em] text-white">
                      Qty {movement.quantity}
                    </span>
                  </div>

                  <h3 className="mt-3 text-xl font-black tracking-[-0.05em]">
                    {movement.product?.name || movement.productId}
                  </h3>

                  <p className="mt-1 text-sm font-bold text-[var(--retail-muted)]">
                    {movement.note || "Stock movement recorded."}
                  </p>
                </div>

                <p className="text-sm font-black text-[var(--retail-muted)]">
                  {new Date(movement.createdAt).toLocaleString()}
                </p>
              </article>
            ))}
          </div>
        </section>
      ) : null}
    </AdminShell>
  );
}
