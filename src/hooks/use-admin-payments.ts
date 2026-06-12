"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { api } from "@/lib/api";
import {
  ConfirmAdminPaymentInput,
  ConfirmAdminPaymentResponse,
  OrderPaymentsResponse,
} from "@/types/admin-payment";
import { useAdminAuthStore } from "@/store/admin-auth-store";

async function confirmAdminPayment(payload: ConfirmAdminPaymentInput) {
  const response = await api.post<ConfirmAdminPaymentResponse>(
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

async function getOrderPayments(orderId: string) {
  const response = await api.get<OrderPaymentsResponse>(
    `/admin/payments/orders/${orderId}`,
  );

  return response.data.data.payments ?? [];
}

export function useConfirmAdminPayment() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: confirmAdminPayment,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-orders"] });
      queryClient.invalidateQueries({ queryKey: ["orders"] });
      queryClient.invalidateQueries({ queryKey: ["driver-deliveries"] });
    },
  });
}

export function useOrderPayments(orderId: string) {
  const isAdminAuthenticated = useAdminAuthStore(
    (state) => state.isAdminAuthenticated,
  );

  return useQuery({
    queryKey: ["order-payments", orderId],
    queryFn: () => getOrderPayments(orderId),
    enabled: isAdminAuthenticated && Boolean(orderId),
  });
}
