"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { api } from "@/lib/api";
import {
  AdjustProductInventoryInput,
  AdminInventoryMovementsResponse,
  AdminInventoryResponse,
  UpdateInventoryInput,
} from "@/types/admin-inventory";
import { useAdminAuthStore } from "@/store/admin-auth-store";

async function getAdminInventory() {
  const response = await api.get<AdminInventoryResponse>("/admin/inventory");
  return response.data.data.inventory ?? response.data.data.items ?? [];
}

async function getStockMovements() {
  const response = await api.get<AdminInventoryMovementsResponse>(
    "/admin/inventory/movements",
  );

  return (
    response.data.data.movements ?? response.data.data.stockMovements ?? []
  );
}

async function updateInventory(payload: UpdateInventoryInput) {
  const response = await api.patch(`/admin/inventory/${payload.inventoryId}`, {
    quantityOnHand: payload.quantityOnHand,
    quantityReserved: payload.quantityReserved,
    lowStockThreshold: payload.lowStockThreshold,
    isAvailable: payload.isAvailable,
  });

  return response.data.data;
}

async function adjustProductInventory(payload: AdjustProductInventoryInput) {
  const response = await api.patch(
    `/admin/inventory/product/${payload.productId}/adjust`,
    {
      quantity: payload.quantity,
      type: payload.type,
      note: payload.note,
    },
  );

  return response.data.data;
}

export function useAdminInventory() {
  const isAdminAuthenticated = useAdminAuthStore(
    (state) => state.isAdminAuthenticated,
  );

  return useQuery({
    queryKey: ["admin-inventory"],
    queryFn: getAdminInventory,
    enabled: isAdminAuthenticated,
  });
}

export function useStockMovements() {
  const isAdminAuthenticated = useAdminAuthStore(
    (state) => state.isAdminAuthenticated,
  );

  return useQuery({
    queryKey: ["stock-movements"],
    queryFn: getStockMovements,
    enabled: isAdminAuthenticated,
  });
}

export function useUpdateInventory() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateInventory,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-inventory"] });
      queryClient.invalidateQueries({ queryKey: ["stock-movements"] });
      queryClient.invalidateQueries({ queryKey: ["products"] });
    },
  });
}

export function useAdjustProductInventory() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: adjustProductInventory,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-inventory"] });
      queryClient.invalidateQueries({ queryKey: ["stock-movements"] });
      queryClient.invalidateQueries({ queryKey: ["products"] });
    },
  });
}
