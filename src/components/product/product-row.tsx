"use client";

import { Product } from "@/types/product";
import { ProductCard } from "./product-card";

export function ProductRow({ products }: { products: Product[] }) {
  return (
    <div className="app-scrollbar flex gap-3 overflow-x-auto pb-2 md:grid md:grid-cols-3 md:gap-5 md:overflow-visible lg:grid-cols-4 xl:grid-cols-5">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
