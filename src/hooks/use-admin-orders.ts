"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { api } from "@/lib/api";
import {
  AdminOrderResponse,
  AdminOrdersResponse,
  UpdateOrderStatusInput,
} from "@/types/admin";
import { useAdminAuthStore } from "@/store/admin-auth-store";

async function getAdminOrders() {
  const response = await api.get<AdminOrdersResponse>("/admin/orders");
  return response.data.data.orders;
}

async function updateAdminOrderStatus(payload: UpdateOrderStatusInput) {
  const response = await api.patch<AdminOrderResponse>(
    `/admin/orders/${payload.orderId}/status`,
    {
      status: payload.status,
      note: payload.note,
    },
  );

  return response.data.data.order;
}

export function useAdminOrders() {
  const isAdminAuthenticated = useAdminAuthStore(
    (state) => state.isAdminAuthenticated,
  );

  return useQuery({
    queryKey: ["admin-orders"],
    queryFn: getAdminOrders,
    enabled: isAdminAuthenticated,
  });
}

export function useUpdateAdminOrderStatus() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateAdminOrderStatus,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-orders"] });
      queryClient.invalidateQueries({ queryKey: ["orders"] });
    },
  });
}
