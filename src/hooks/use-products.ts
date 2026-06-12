import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api";
import { demoProducts } from "@/lib/demo/demo-products";
import type { Product } from "@/types/product";

export type { Product };

const isDemoMode = process.env.NEXT_PUBLIC_DEMO_MODE !== "false";

function extractProducts(responseData: unknown): Product[] {
  const root = responseData as {
    data?: unknown;
    products?: Product[];
    items?: Product[];
  };

  const payload = root.data as
    | Product[]
    | {
        products?: Product[];
        items?: Product[];
      }
    | undefined;

  if (Array.isArray(payload)) {
    return payload;
  }

  if (payload && Array.isArray(payload.products)) {
    return payload.products;
  }

  if (payload && Array.isArray(payload.items)) {
    return payload.items;
  }

  if (Array.isArray(root.products)) {
    return root.products;
  }

  if (Array.isArray(root.items)) {
    return root.items;
  }

  return [];
}

export function useProducts() {
  return useQuery<Product[]>({
    queryKey: ["products"],
    queryFn: async () => {
      if (isDemoMode) {
        return [...demoProducts].sort(
          (a, b) => a.sortOrder - b.sortOrder,
        ) as unknown as Product[];
      }

      const response = await api.get("/products");
      return extractProducts(response.data);
    },
  });
}
