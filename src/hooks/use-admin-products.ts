"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { api } from "@/lib/api";
import {
  AdminProductResponse,
  AdminProductsResponse,
  CreateAdminProductInput,
} from "@/types/admin-product";
import { useAdminAuthStore } from "@/store/admin-auth-store";

async function getAdminProducts() {
  const response = await api.get<AdminProductsResponse>("/admin/products");
  return response.data.data.products;
}

async function createAdminProduct(payload: CreateAdminProductInput) {
  const response = await api.post<AdminProductResponse>(
    "/admin/products",
    payload,
  );

  return response.data.data.product;
}

export function useAdminProducts() {
  const isAdminAuthenticated = useAdminAuthStore(
    (state) => state.isAdminAuthenticated,
  );

  return useQuery({
    queryKey: ["admin-products"],
    queryFn: getAdminProducts,
    enabled: isAdminAuthenticated,
  });
}

export function useCreateAdminProduct() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createAdminProduct,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-products"] });
      queryClient.invalidateQueries({ queryKey: ["products"] });
      queryClient.invalidateQueries({ queryKey: ["admin-inventory"] });
    },
  });
}
