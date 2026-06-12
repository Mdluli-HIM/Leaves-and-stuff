"use client";

import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api";
import { Order } from "@/types/order";
import { useAuthStore } from "@/store/auth-store";

type CustomerOrdersResponse = {
  success: boolean;
  message: string;
  data: {
    orders: Order[];
  };
};

type CustomerOrderResponse = {
  success: boolean;
  message: string;
  data: {
    order: Order;
  };
};

async function getCustomerOrders() {
  const response = await api.get<CustomerOrdersResponse>("/orders");
  return response.data.data.orders;
}

async function getCustomerOrder(orderId: string) {
  const response = await api.get<CustomerOrderResponse>(`/orders/${orderId}`);
  return response.data.data.order;
}

export function useCustomerOrders() {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const hasHydrated = useAuthStore((state) => state.hasHydrated);

  return useQuery({
    queryKey: ["customer-orders"],
    queryFn: getCustomerOrders,
    enabled: hasHydrated && isAuthenticated,
  });
}

export function useCustomerOrder(orderId: string) {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const hasHydrated = useAuthStore((state) => state.hasHydrated);

  return useQuery({
    queryKey: ["customer-order", orderId],
    queryFn: () => getCustomerOrder(orderId),
    enabled: hasHydrated && isAuthenticated && Boolean(orderId),
  });
}
