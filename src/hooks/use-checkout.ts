"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { api } from "@/lib/api";
import { Order } from "@/types/order";

type CheckoutInput = {
  fulfillmentType: "DELIVERY" | "PICKUP";
  addressId?: string;
  paymentMethod:
    | "TAP_ON_DELIVERY"
    | "CASH_ON_DELIVERY"
    | "CARD_ON_PICKUP"
    | "CASH_ON_PICKUP";
  notes?: string;
};

type CheckoutResponse = {
  success: boolean;
  message: string;
  data: {
    order: Order;
  };
};

async function createCheckout(payload: CheckoutInput) {
  const response = await api.post<CheckoutResponse>("/checkout", payload);
  return response.data.data.order;
}

export function useCheckout() {
  const router = useRouter();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createCheckout,
    onSuccess: (order) => {
      queryClient.invalidateQueries({ queryKey: ["cart"] });
      queryClient.invalidateQueries({ queryKey: ["customer-orders"] });
      queryClient.invalidateQueries({ queryKey: ["orders"] });

      router.push(`/orders/${order.id}`);
    },
  });
}
