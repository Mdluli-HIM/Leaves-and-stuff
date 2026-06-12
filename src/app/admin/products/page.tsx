"use client";

import Link from "next/link";
import Image from "next/image";
import { Eye, Package, Plus, Search, ShoppingBag, Tag } from "lucide-react";
import { useMemo, useState } from "react";
import { AdminShell } from "@/components/admin/admin-shell";
import { CreateProductForm } from "@/components/admin/products/create-product-form";
import { useProducts } from "@/hooks/use-products";
import { formatMoney } from "@/lib/format-money";
import { Product } from "@/types/product";

const productFilters = [
  "ALL",
  "FLOWER",
  "EDIBLE",
  "OIL",
  "ACCESSORY",
  "OTHER",
] as const;

const availabilityFilters = [
  "ALL",
  "IN_STOCK",
  "LOW_STOCK",
  "SOLD_OUT",
] as const;

function getProductImage(product: Product) {
  return (
    product.images?.find((image) => image.isPrimary)?.url ||
    product.images?.[0]?.url ||
    "https://images.unsplash.com/photo-1603909223429-69bb7101f420?q=80&w=1200"
  );
}

function getStatusClass(value: string) {
  if (value === "ACTIVE" || value === "IN_STOCK") {
    return "bg-green-100 text-green-800";
  }

  if (value === "LOW_STOCK" || value === "DRAFT") {
    return "bg-[var(--retail-gold)] text-white";
  }

  if (value === "SOLD_OUT" || value === "ARCHIVED") {
    return "bg-red-100 text-red-800";
  }

  return "bg-[var(--retail-charcoal)] text-white";
}

function ProductAdminCard({ product }: { product: Product }) {
  return (
    <article className="grid gap-5 border border-[var(--retail-line)] bg-white p-4 transition hover:border-[var(--retail-black)] lg:grid-cols-[180px_1fr_auto]">
      <div className="relative aspect-square overflow-hidden bg-[#efeeeb]">
        <Image
          src={getProductImage(product)}
          alt={product.name}
          fill
          sizes="180px"
          className="object-cover"
        />
      </div>

      <div className="min-w-0">
        <div className="flex flex-wrap gap-2">
          <span
            className={`px-3 py-1 text-[10px] font-black uppercase tracking-[0.12em] ${getStatusClass(
              product.status,
            )}`}
          >
            {product.status}
          </span>

          <span
            className={`px-3 py-1 text-[10px] font-black uppercase tracking-[0.12em] ${getStatusClass(
              product.availability,
            )}`}
          >
            {product.availability.replaceAll("_", " ")}
          </span>

          <span className="bg-[var(--retail-charcoal)] px-3 py-1 text-[10px] font-black uppercase tracking-[0.12em] text-white">
            {product.productType}
          </span>
        </div>

        <h2 className="mt-5 max-w-[720px] text-[34px] font-black leading-[0.9] tracking-[-0.08em] md:text-[44px]">
          {product.name}
        </h2>

        <p className="mt-3 max-w-[680px] text-sm font-bold leading-snug text-[var(--retail-muted)]">
          {product.shortDescription ||
            product.description ||
            "Premium store product."}
        </p>

        <div className="mt-5 grid gap-3 text-sm font-bold text-[var(--retail-muted)] sm:grid-cols-3">
          <p className="truncate">
            SKU:{" "}
            <span className="text-[var(--retail-black)]">
              {product.sku || "Not set"}
            </span>
          </p>

          <p className="truncate">
            Category:{" "}
            <span className="text-[var(--retail-black)]">
              {product.category?.name || "Uncategorised"}
            </span>
          </p>

          <p className="truncate">
            Size:{" "}
            <span className="text-[var(--retail-black)]">
              {product.sizeLabel || "Not set"}
            </span>
          </p>
        </div>
      </div>

      <div className="flex items-end justify-between gap-6 border-t border-[var(--retail-line)] pt-4 lg:flex-col lg:items-end lg:border-l lg:border-t-0 lg:pl-5 lg:pt-0">
        <div className="text-left lg:text-right">
          <p className="text-[11px] font-black uppercase tracking-[0.16em] text-[var(--retail-muted)]">
            Price
          </p>

          <p className="mt-2 text-[30px] font-black leading-none tracking-[-0.07em] text-[var(--retail-gold)]">
            {formatMoney(product.priceCents)}
          </p>
        </div>

        <Link
          href={`/admin/products/${product.id}`}
          className="flex h-11 items-center gap-2 bg-[var(--retail-charcoal)] px-4 text-[12px] font-black uppercase tracking-[0.12em] text-white transition hover:bg-[var(--retail-gold)]"
        >
          <Eye className="h-4 w-4" />
          Manage
        </Link>
      </div>
    </article>
  );
}

export default function AdminProductsPage() {
  const { data: products = [], isLoading } = useProducts();

  const [search, setSearch] = useState("");
  const [selectedType, setSelectedType] =
    useState<(typeof productFilters)[number]>("ALL");
  const [selectedAvailability, setSelectedAvailability] =
    useState<(typeof availabilityFilters)[number]>("ALL");
  const [showCreateForm, setShowCreateForm] = useState(false);

  const activeProducts = products.filter(
    (product) => product.status === "ACTIVE",
  );
  const soldOutProducts = products.filter(
    (product) => product.availability === "SOLD_OUT",
  );
  const featuredProducts = products.filter((product) => product.isFeatured);

  const filteredProducts = useMemo(() => {
    const searchValue = search.toLowerCase().trim();

    return products.filter((product) => {
      const typeMatches =
        selectedType === "ALL" || product.productType === selectedType;

      const availabilityMatches =
        selectedAvailability === "ALL" ||
        product.availability === selectedAvailability;

      const searchMatches =
        searchValue.length === 0 ||
        product.name.toLowerCase().includes(searchValue) ||
        product.shortDescription?.toLowerCase().includes(searchValue) ||
        product.description?.toLowerCase().includes(searchValue) ||
        product.sku?.toLowerCase().includes(searchValue) ||
        product.category?.name?.toLowerCase().includes(searchValue);

      return typeMatches && availabilityMatches && searchMatches;
    });
  }, [products, search, selectedType, selectedAvailability]);

  return (
    <AdminShell>
      <header className="mb-10 border-b border-[var(--retail-line)] pb-8">
        <div className="flex flex-wrap items-start justify-between gap-5">
          <div>
            <p className="premium-eyebrow">Product catalogue</p>

            <h1 className="mt-3 text-[58px] font-black leading-[0.84] tracking-[-0.09em] text-[var(--retail-black)] md:text-[96px]">
              Products
            </h1>

            <p className="mt-5 max-w-[760px] text-base font-bold leading-snug text-[var(--retail-muted)]">
              Manage store products, pricing, category visibility, availability
              and premium catalogue presentation.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setShowCreateForm((value) => !value)}
            className="premium-button-dark flex h-14 items-center gap-2 px-6 text-sm"
          >
            <Plus className="h-4 w-4" />
            {showCreateForm ? "Close form" : "New product"}
          </button>
        </div>
      </header>

      <section className="mb-6 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <article className="premium-card p-5">
          <ShoppingBag className="h-6 w-6 text-[var(--retail-gold)]" />
          <p className="mt-8 text-[11px] font-black uppercase tracking-[0.16em] text-[var(--retail-muted)]">
            Total products
          </p>
          <h2 className="mt-2 text-[48px] font-black leading-none tracking-[-0.08em]">
            {isLoading ? "—" : products.length}
          </h2>
        </article>

        <article className="premium-card p-5">
          <Package className="h-6 w-6 text-[var(--retail-gold)]" />
          <p className="mt-8 text-[11px] font-black uppercase tracking-[0.16em] text-[var(--retail-muted)]">
            Active products
          </p>
          <h2 className="mt-2 text-[48px] font-black leading-none tracking-[-0.08em]">
            {isLoading ? "—" : activeProducts.length}
          </h2>
        </article>

        <article className="premium-card p-5">
          <Tag className="h-6 w-6 text-[var(--retail-gold)]" />
          <p className="mt-8 text-[11px] font-black uppercase tracking-[0.16em] text-[var(--retail-muted)]">
            Featured
          </p>
          <h2 className="mt-2 text-[48px] font-black leading-none tracking-[-0.08em]">
            {isLoading ? "—" : featuredProducts.length}
          </h2>
        </article>

        <article className="premium-card-dark p-5">
          <Package className="h-6 w-6 text-[var(--retail-gold)]" />
          <p className="mt-8 text-[11px] font-black uppercase tracking-[0.16em] text-white/50">
            Sold out
          </p>
          <h2 className="mt-2 text-[48px] font-black leading-none tracking-[-0.08em]">
            {isLoading ? "—" : soldOutProducts.length}
          </h2>
        </article>
      </section>

      {showCreateForm ? (
        <section className="mb-8 border border-[var(--retail-line)] bg-white p-5">
          <CreateProductForm />
        </section>
      ) : null}

      <section className="mb-8 grid gap-6 lg:grid-cols-[1fr_auto]">
        <div>
          <div className="frameless-search-wrap flex h-14 items-center gap-4 bg-transparent">
            <Search className="h-5 w-5 shrink-0 text-[var(--retail-muted)]" />

            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search products, SKU, category..."
              className="frameless-search-input h-full w-full text-[16px] font-bold text-[var(--retail-black)] placeholder:text-[var(--retail-muted)]"
            />
          </div>

          <p className="mt-4 max-w-[560px] text-[13px] font-bold leading-snug text-[var(--retail-muted)]">
            Search by product name, category, SKU, description or strain.
          </p>
        </div>

        <div className="space-y-4">
          <div className="app-scrollbar flex gap-6 overflow-x-auto border-y border-[var(--retail-line)] py-3">
            {productFilters.map((filter) => (
              <button
                key={filter}
                type="button"
                onClick={() => setSelectedType(filter)}
                className={`shrink-0 text-[12px] font-black uppercase tracking-[0.13em] transition ${
                  selectedType === filter
                    ? "text-[var(--retail-gold)]"
                    : "text-[var(--retail-muted)] hover:text-[var(--retail-black)]"
                }`}
              >
                {filter === "ALL" ? "All types" : filter}
              </button>
            ))}
          </div>

          <div className="app-scrollbar flex gap-6 overflow-x-auto border-b border-[var(--retail-line)] pb-3">
            {availabilityFilters.map((filter) => (
              <button
                key={filter}
                type="button"
                onClick={() => setSelectedAvailability(filter)}
                className={`shrink-0 text-[12px] font-black uppercase tracking-[0.13em] transition ${
                  selectedAvailability === filter
                    ? "text-[var(--retail-gold)]"
                    : "text-[var(--retail-muted)] hover:text-[var(--retail-black)]"
                }`}
              >
                {filter.replaceAll("_", " ")}
              </button>
            ))}
          </div>
        </div>
      </section>

      {isLoading ? (
        <section className="space-y-4">
          {[0, 1, 2, 3].map((item) => (
            <div
              key={item}
              className="h-52 animate-pulse border border-[var(--retail-line)] bg-white"
            />
          ))}
        </section>
      ) : null}

      {!isLoading && filteredProducts.length > 0 ? (
        <section className="space-y-4">
          {filteredProducts.map((product) => (
            <ProductAdminCard key={product.id} product={product} />
          ))}
        </section>
      ) : null}

      {!isLoading && filteredProducts.length === 0 ? (
        <section className="premium-card px-6 py-20 text-center">
          <ShoppingBag className="mx-auto h-10 w-10 text-[var(--retail-gold)]" />

          <h2 className="mt-6 text-[52px] font-black leading-[0.86] tracking-[-0.09em]">
            No products found.
          </h2>

          <p className="mx-auto mt-4 max-w-[420px] text-sm font-bold leading-snug text-[var(--retail-muted)]">
            Try another search term, product type or availability filter.
          </p>
        </section>
      ) : null}
    </AdminShell>
  );
}
