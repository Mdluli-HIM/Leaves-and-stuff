"use client";

import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api";
import { OrderResponse, OrdersResponse } from "@/types/order";
import { useAuthStore } from "@/store/auth-store";

async function getOrders() {
  const response = await api.get<OrdersResponse>("/orders");
  return response.data.data.orders;
}

async function getOrderById(orderId: string) {
  const response = await api.get<OrderResponse>(`/orders/${orderId}`);
  return response.data.data.order;
}

export function useOrders() {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

  return useQuery({
    queryKey: ["orders"],
    queryFn: getOrders,
    enabled: isAuthenticated,
  });
}

export function useOrder(orderId: string) {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

  return useQuery({
    queryKey: ["order", orderId],
    queryFn: () => getOrderById(orderId),
    enabled: isAuthenticated && Boolean(orderId),
  });
}
