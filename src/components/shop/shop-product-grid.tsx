"use client";

import { Product } from "@/types/product";
import { ProductCard } from "@/components/product/product-card";

export function ShopProductGrid({ products }: { products: Product[] }) {
  if (products.length === 0) {
    return (
      <div className="rounded-[28px] bg-[var(--surface)] px-6 py-12 text-center">
        <p className="text-sm font-black uppercase tracking-[0.12em] text-[var(--olive-dark)]">
          No products found
        </p>

        <h2 className="mt-2 text-3xl font-black tracking-[-0.06em]">
          Try another category or search.
        </h2>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 md:gap-5 lg:grid-cols-5 xl:grid-cols-6">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
