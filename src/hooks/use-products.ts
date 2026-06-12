import { useQuery } from "@tanstack/react-query";
import { api, IS_DEMO_MODE } from "@/lib/api";
import { demoProducts } from "@/lib/demo/demo-products";
import type { Product } from "@/types/product";

export type { Product };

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
      if (IS_DEMO_MODE) {
        return [...demoProducts].sort(
          (a, b) => a.sortOrder - b.sortOrder,
        ) as unknown as Product[];
      }

      const response = await api.get("/products");
      return extractProducts(response.data);
    },
  });
}
