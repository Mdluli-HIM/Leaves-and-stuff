"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { api } from "@/lib/api";
import {
  ConfirmDriverPaymentInput,
  DriverDeliveriesResponse,
  DriverDeliveryResponse,
  UpdateDriverDeliveryInput,
} from "@/types/driver";
import { useDriverAuthStore } from "@/store/driver-auth-store";

async function getDriverDeliveries() {
  const response =
    await api.get<DriverDeliveriesResponse>("/driver/deliveries");

  return response.data.data.deliveries ?? response.data.data.orders ?? [];
}

async function updateDriverDeliveryStatus(payload: UpdateDriverDeliveryInput) {
  const response = await api.patch<DriverDeliveryResponse>(
    `/driver/deliveries/${payload.orderId}/status`,
    {
      status: payload.status,
      note: payload.note,
      failedReason: payload.failedReason,
    },
  );

  return response.data.data.delivery ?? response.data.data.order;
}

async function confirmDriverPayment(payload: ConfirmDriverPaymentInput) {
  const response = await api.post(
    `/driver/deliveries/${payload.orderId}/payment`,
    {
      method: payload.method,
      reference: payload.reference,
      note: payload.note,
    },
  );

  return response.data.data;
}

async function getDriverDelivery(orderId: string) {
  const deliveries = await getDriverDeliveries();
  const delivery = deliveries.find((item) => item.id === orderId);

  if (!delivery) {
    throw new Error("Delivery not found");
  }

  return delivery;
}

export function useDriverDeliveries() {
  const isDriverAuthenticated = useDriverAuthStore(
    (state) => state.isDriverAuthenticated,
  );

  return useQuery({
    queryKey: ["driver-deliveries"],
    queryFn: getDriverDeliveries,
    enabled: isDriverAuthenticated,
    refetchOnMount: "always",
    refetchOnWindowFocus: true,
  });
}

export function useDriverDelivery(orderId: string) {
  const isDriverAuthenticated = useDriverAuthStore(
    (state) => state.isDriverAuthenticated,
  );

  return useQuery({
    queryKey: ["driver-deliveries", orderId],
    queryFn: () => getDriverDelivery(orderId),
    enabled: isDriverAuthenticated && Boolean(orderId),
    refetchOnMount: "always",
    refetchOnWindowFocus: true,
  });
}

function invalidateDriverDeliveryQueries(
  queryClient: ReturnType<typeof useQueryClient>,
) {
  queryClient.invalidateQueries({ queryKey: ["driver-deliveries"] });
  queryClient.invalidateQueries({ queryKey: ["admin-orders"] });
  queryClient.invalidateQueries({ queryKey: ["orders"] });
}

export function useUpdateDriverDeliveryStatus() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateDriverDeliveryStatus,
    onSuccess: () => {
      invalidateDriverDeliveryQueries(queryClient);
    },
  });
}

export function useMarkOutForDelivery() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: { orderId: string; note?: string }) =>
      updateDriverDeliveryStatus({
        orderId: payload.orderId,
        status: "OUT_FOR_DELIVERY",
        note: payload.note,
      }),
    onSuccess: () => {
      invalidateDriverDeliveryQueries(queryClient);
    },
  });
}

export function useMarkDelivered() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: { orderId: string; note?: string }) =>
      updateDriverDeliveryStatus({
        orderId: payload.orderId,
        status: "DELIVERED",
        note: payload.note,
      }),
    onSuccess: () => {
      invalidateDriverDeliveryQueries(queryClient);
    },
  });
}

export function useMarkDeliveryFailed() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: {
      orderId: string;
      reason?: string;
      note?: string;
    }) =>
      updateDriverDeliveryStatus({
        orderId: payload.orderId,
        status: "DELIVERY_FAILED",
        failedReason: payload.reason,
        note: payload.note,
      }),
    onSuccess: () => {
      invalidateDriverDeliveryQueries(queryClient);
    },
  });
}

export function useConfirmDriverPayment() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: confirmDriverPayment,
    onSuccess: () => {
      invalidateDriverDeliveryQueries(queryClient);
    },
  });
}
