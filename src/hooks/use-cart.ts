"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { api } from "@/lib/api";
import { useAuthStore } from "@/store/auth-store";
import { CartResponse } from "@/types/cart";

type AddCartItemInput = {
  productId: string;
  quantity: number;
};

type UpdateCartItemInput = {
  itemId: string;
  quantity: number;
};

async function getCart() {
  const response = await api.get<CartResponse>("/cart");
  return response.data.data.cart;
}

async function addCartItem(payload: AddCartItemInput) {
  const response = await api.post<CartResponse>("/cart/items", payload);
  return response.data.data.cart;
}

async function updateCartItem(payload: UpdateCartItemInput) {
  const response = await api.patch<CartResponse>(
    `/cart/items/${payload.itemId}`,
    {
      quantity: payload.quantity,
    },
  );

  return response.data.data.cart;
}

async function removeCartItem(itemId: string) {
  const response = await api.delete<CartResponse>(`/cart/items/${itemId}`);
  return response.data.data.cart;
}

async function clearCart() {
  const response = await api.delete<CartResponse>("/cart/clear");
  return response.data.data.cart;
}

export function useCart() {
  const user = useAuthStore((state) => state.user);
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const hasHydrated = useAuthStore((state) => state.hasHydrated);

  return useQuery({
    queryKey: ["cart", user?.id],
    queryFn: getCart,
    enabled: hasHydrated && isAuthenticated && Boolean(user?.id),
    staleTime: 0,
    refetchOnMount: "always",
    refetchOnWindowFocus: true,
  });
}

export function useAddCartItem() {
  const queryClient = useQueryClient();
  const user = useAuthStore((state) => state.user);

  return useMutation({
    mutationFn: addCartItem,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["cart", user?.id] });
      queryClient.invalidateQueries({ queryKey: ["products"] });
    },
  });
}

/**
 * Backwards-compatible alias.
 * Some components still import useAddToCart.
 */
export function useAddToCart() {
  return useAddCartItem();
}

export function useUpdateCartItem() {
  const queryClient = useQueryClient();
  const user = useAuthStore((state) => state.user);

  return useMutation({
    mutationFn: updateCartItem,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["cart", user?.id] });
      queryClient.invalidateQueries({ queryKey: ["products"] });
    },
  });
}

export function useRemoveCartItem() {
  const queryClient = useQueryClient();
  const user = useAuthStore((state) => state.user);

  return useMutation({
    mutationFn: removeCartItem,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["cart", user?.id] });
      queryClient.invalidateQueries({ queryKey: ["products"] });
    },
  });
}

/**
 * Backwards-compatible alias.
 */
export function useRemoveFromCart() {
  return useRemoveCartItem();
}

export function useClearCart() {
  const queryClient = useQueryClient();
  const user = useAuthStore((state) => state.user);

  return useMutation({
    mutationFn: clearCart,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["cart", user?.id] });
      queryClient.invalidateQueries({ queryKey: ["products"] });
    },
  });
}
