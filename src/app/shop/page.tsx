"use client";

import { Search } from "lucide-react";
import { useMemo, useState } from "react";
import { CustomerShell } from "@/components/customer/customer-shell";
import { ProductCard } from "@/components/product/product-card";
import { useProducts } from "@/hooks/use-products";

const filters = [
  "All",
  "FLOWER",
  "EDIBLE",
  "OIL",
  "ACCESSORY",
  "OTHER",
] as const;

export default function ShopPage() {
  const { data: products = [], isLoading } = useProducts();

  const [search, setSearch] = useState("");
  const [selectedFilter, setSelectedFilter] =
    useState<(typeof filters)[number]>("All");

  const filteredProducts = useMemo(() => {
    const searchValue = search.toLowerCase().trim();

    return products.filter((product) => {
      const typeMatches =
        selectedFilter === "All" || product.productType === selectedFilter;

      const searchMatches =
        searchValue.length === 0 ||
        product.name.toLowerCase().includes(searchValue) ||
        product.shortDescription?.toLowerCase().includes(searchValue) ||
        product.category?.name?.toLowerCase().includes(searchValue) ||
        product.strainType?.toLowerCase().includes(searchValue);

      return typeMatches && searchMatches;
    });
  }, [products, search, selectedFilter]);

  return (
    <CustomerShell>
      <header className="mb-10 border-b border-[var(--retail-line)] pb-8">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
          <div>
            <p className="premium-eyebrow">Shop catalogue</p>

            <h1 className="mt-3 max-w-[760px] text-[56px] font-black leading-[0.84] tracking-[-0.09em] md:text-[88px]">
              Browse available stock.
            </h1>
          </div>

          <div>
            <div className="frameless-search-wrap flex h-14 items-center gap-4 bg-transparent">
              <Search className="h-5 w-5 shrink-0 text-[var(--retail-muted)]" />

              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search flower, edibles, oils..."
                className="frameless-search-input h-full w-full text-[16px] font-bold text-[var(--retail-black)] placeholder:text-[var(--retail-muted)]"
              />
            </div>

            <p className="mt-4 max-w-[560px] text-[13px] font-bold leading-snug text-[var(--retail-muted)]">
              Clean catalogue view with live product availability, pricing and
              store checkout.
            </p>
          </div>
        </div>
      </header>

      <section className="premium-section-line mb-10 py-4">
          <div className="app-scrollbar flex gap-8 overflow-x-auto">
            {filters.map((filter) => (
              <button
                key={filter}
                onClick={() => setSelectedFilter(filter)}
                className={`shrink-0 text-[13px] font-black uppercase tracking-[0.13em] transition ${
                  selectedFilter === filter
                    ? "text-[var(--retail-gold)]"
                    : "text-[var(--retail-muted)] hover:text-[var(--retail-black)]"
                }`}
              >
                {filter === "All" ? "All products" : filter}
              </button>
            ))}
          </div>
      </section>

      {isLoading ? (
          <section className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[0, 1, 2, 3, 4, 5, 6, 7].map((item) => (
              <div
                key={item}
                className="h-[430px] animate-pulse border border-[var(--retail-line)] bg-white"
              />
            ))}
          </section>
      ) : null}

      {!isLoading && filteredProducts.length > 0 ? (
          <section className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </section>
      ) : null}

      {!isLoading && filteredProducts.length === 0 ? (
          <section className="premium-card px-6 py-20 text-center">
            <h2 className="text-[44px] font-black leading-[0.9] tracking-[-0.08em]">
              No products found.
            </h2>

            <p className="mx-auto mt-4 max-w-[420px] text-sm font-bold text-[var(--retail-muted)]">
              Try another category or search term.
            </p>
          </section>
      ) : null}
    </CustomerShell>
  );
}
