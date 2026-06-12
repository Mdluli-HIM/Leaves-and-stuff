"use client";

import { useMemo } from "react";
import { useProducts } from "@/hooks/use-products";

export function useProductBySlug(slug: string) {
  const productsQuery = useProducts();

  const product = useMemo(() => {
    return productsQuery.data?.find((item) => item.slug === slug);
  }, [productsQuery.data, slug]);

  const relatedProducts = useMemo(() => {
    if (!product || !productsQuery.data) return [];

    return productsQuery.data
      .filter(
        (item) =>
          item.id !== product.id && item.category?.id === product.category?.id,
      )
      .slice(0, 4);
  }, [product, productsQuery.data]);

  return {
    ...productsQuery,
    product,
    relatedProducts,
  };
}
