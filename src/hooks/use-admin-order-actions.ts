"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "@/lib/api";

type AdminOrderStatus =
  | "PENDING"
  | "CONFIRMED"
  | "PACKING"
  | "OUT_FOR_DELIVERY"
  | "DELIVERED"
  | "DELIVERY_FAILED"
  | "CANCELLED";

type UpdateAdminOrderStatusInput = {
  orderId: string;
  status: AdminOrderStatus;
  note?: string;
  failedReason?: string;
};

type ConfirmAdminOrderPaymentInput = {
  orderId: string;
  method:
    | "TAP_ON_DELIVERY"
    | "CASH_ON_DELIVERY"
    | "CARD_ON_PICKUP"
    | "CASH_ON_PICKUP";
  amountCents: number;
  reference?: string;
  note?: string;
};

async function updateAdminOrderStatus(payload: UpdateAdminOrderStatusInput) {
  const body: {
    status: AdminOrderStatus;
    note?: string;
    failedReason?: string;
  } = {
    status: payload.status,
  };

  if (payload.note) {
    body.note = payload.note;
  }

  if (payload.failedReason) {
    body.failedReason = payload.failedReason;
  }

  const response = await api.patch(
    `/admin/orders/${payload.orderId}/status`,
    body,
  );

  return response.data.data;
}

async function confirmAdminOrderPayment(
  payload: ConfirmAdminOrderPaymentInput,
) {
  const response = await api.post(
    `/admin/payments/orders/${payload.orderId}/confirm`,
    {
      method: payload.method,
      amountCents: payload.amountCents,
      reference: payload.reference,
      note: payload.note,
    },
  );

  return response.data.data;
}

export function useUpdateAdminOrderStatus() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateAdminOrderStatus,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-orders"] });
      queryClient.invalidateQueries({ queryKey: ["orders"] });
      queryClient.invalidateQueries({ queryKey: ["customer-orders"] });
      queryClient.invalidateQueries({ queryKey: ["driver-deliveries"] });
      queryClient.invalidateQueries({ queryKey: ["admin-inventory"] });
      queryClient.invalidateQueries({ queryKey: ["stock-movements"] });
    },
  });
}

export function useConfirmAdminOrderPayment() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: confirmAdminOrderPayment,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-orders"] });
      queryClient.invalidateQueries({ queryKey: ["orders"] });
      queryClient.invalidateQueries({ queryKey: ["customer-orders"] });
      queryClient.invalidateQueries({ queryKey: ["driver-deliveries"] });
    },
  });
}
