"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { api } from "@/lib/api";
import {
  AddressResponse,
  AddressesResponse,
  CreateAddressInput,
} from "@/types/address";
import { useAuthStore } from "@/store/auth-store";

async function getAddresses() {
  const response = await api.get<AddressesResponse>("/account/addresses");
  return response.data.data.addresses;
}

async function createAddress(payload: CreateAddressInput) {
  const response = await api.post<AddressResponse>(
    "/account/addresses",
    payload,
  );

  return response.data.data.address;
}

async function setDefaultAddress(addressId: string) {
  const response = await api.patch<AddressResponse>(
    `/account/addresses/${addressId}/default`,
  );

  return response.data.data.address;
}

export function useAddresses() {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

  return useQuery({
    queryKey: ["addresses"],
    queryFn: getAddresses,
    enabled: isAuthenticated,
  });
}

export function useCreateAddress() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createAddress,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["addresses"] });
    },
  });
}

export function useSetDefaultAddress() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: setDefaultAddress,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["addresses"] });
    },
  });
}
