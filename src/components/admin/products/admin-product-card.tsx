"use client";

import Image from "next/image";
import { BadgeCheck, Package, Tag } from "lucide-react";
import { Product } from "@/types/product";
import { formatMoney } from "@/lib/format-money";
import { cn } from "@/lib/cn";

function getProductImage(product: Product) {
  return (
    product.images?.find((image) => image.isPrimary)?.url ||
    product.images?.[0]?.url ||
    "https://images.unsplash.com/photo-1603909223429-69bb7101f420?q=80&w=1200"
  );
}

function statusClass(status: string) {
  if (status === "ACTIVE") return "bg-green-100 text-green-700";
  if (status === "DRAFT") return "bg-orange-100 text-orange-700";
  return "bg-red-100 text-red-700";
}

function availabilityClass(availability: string) {
  if (availability === "IN_STOCK") return "bg-green-100 text-green-700";
  if (availability === "LOW_STOCK") return "bg-[var(--gold-soft)] text-[var(--text-main)]";
  return "bg-red-100 text-red-700";
}

export function AdminProductCard({ product }: { product: Product }) {
  return (
    <article className="overflow-hidden border border-[var(--border-soft)] bg-white shadow-none">
      <div className="relative aspect-[4/3] overflow-hidden bg-[var(--app-bg-soft)]">
        <Image
          src={getProductImage(product)}
          alt={product.name}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover"
        />

        <div className="absolute left-4 top-4 flex flex-wrap gap-2">
          <span
            className={cn(
              "rounded-full px-3 py-1 text-[10px] font-black uppercase tracking-[0.1em]",
              statusClass(product.status),
            )}
          >
            {product.status}
          </span>

          <span
            className={cn(
              "rounded-full px-3 py-1 text-[10px] font-black uppercase tracking-[0.1em]",
              availabilityClass(product.availability),
            )}
          >
            {product.availability.replaceAll("_", " ")}
          </span>
        </div>
      </div>

      <div className="p-5">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <p className="text-[10px] font-black uppercase tracking-[0.16em] text-[var(--olive-dark)]">
              {product.productType}
            </p>

            <h3 className="mt-2 line-clamp-2 text-2xl font-black leading-[0.9] tracking-[-0.06em] text-[var(--text-main)]">
              {product.name}
            </h3>
          </div>

          <div className="bg-[var(--gold)] px-4 py-2 text-sm font-black text-white">
            {formatMoney(product.priceCents)}
          </div>
        </div>

        <p className="mt-3 line-clamp-2 text-sm font-bold leading-snug text-[var(--text-muted)]">
          {product.shortDescription}
        </p>

        <div className="mt-5 grid grid-cols-3 gap-2">
          <div className="rounded-[18px] bg-[var(--app-bg-soft)] p-3">
            <Package className="h-4 w-4 text-[var(--olive-dark)]" />
            <p className="mt-2 truncate text-[11px] font-black">
              {product.sku || "No SKU"}
            </p>
          </div>

          <div className="rounded-[18px] bg-[var(--app-bg-soft)] p-3">
            <Tag className="h-4 w-4 text-[var(--olive-dark)]" />
            <p className="mt-2 truncate text-[11px] font-black">
              {product.category?.name || "Category"}
            </p>
          </div>

          <div className="rounded-[18px] bg-[var(--app-bg-soft)] p-3">
            <BadgeCheck className="h-4 w-4 text-[var(--olive-dark)]" />
            <p className="mt-2 truncate text-[11px] font-black">
              {product.isFeatured ? "Featured" : "Standard"}
            </p>
          </div>
        </div>
      </div>
    </article>
  );
}
