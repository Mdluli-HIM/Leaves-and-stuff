"use client";

import { useParams } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { AppShell } from "@/components/layout/app-shell";
import { ProductDetailView } from "@/components/product/product-detail-view";
import { api } from "@/lib/api";
import { Product } from "@/types/product";

type ProductResponse = {
  success: boolean;
  data: {
    product: Product;
  };
};

async function getProduct(slug: string) {
  const response = await api.get<ProductResponse>(`/products/${slug}`);
  return response.data.data.product;
}

export default function ProductDetailPage() {
  const params = useParams<{ slug: string }>();
  const slug = params.slug;

  const {
    data: product,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["product", slug],
    queryFn: () => getProduct(slug),
    enabled: Boolean(slug),
  });

  return (
    <AppShell>
      {isLoading ? (
        <div className="w-full px-5 pt-6 md:px-8 md:pt-28 lg:px-12 xl:px-16 2xl:px-20">
          <div className="grid gap-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1fr)]">
            <div className="min-h-[360px] animate-pulse rounded-[34px] bg-white/50 md:min-h-[620px]" />
            <div className="min-h-[480px] animate-pulse rounded-[34px] bg-white/50" />
          </div>
        </div>
      ) : null}

      {isError ? (
        <div className="w-full px-5 pt-6 md:px-8 md:pt-28 lg:px-12 xl:px-16 2xl:px-20">
          <div className="rounded-[34px] bg-[var(--surface)] px-6 py-12 text-center">
            <p className="text-sm font-black uppercase tracking-[0.12em] text-[var(--olive-dark)]">
              Product not found
            </p>

            <h1 className="mt-2 text-4xl font-black tracking-[-0.07em]">
              This product could not be loaded.
            </h1>
          </div>
        </div>
      ) : null}

      {product ? <ProductDetailView product={product} /> : null}
    </AppShell>
  );
}
