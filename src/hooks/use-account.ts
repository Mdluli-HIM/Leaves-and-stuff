"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { api } from "@/lib/api";
import {
  AccountAddressesResponse,
  AccountProfileResponse,
  CreateAddressInput,
  UpdateProfileInput,
} from "@/types/account";
import { useAuthStore } from "@/store/auth-store";

async function getAccountProfile() {
  const response = await api.get<AccountProfileResponse>("/account/profile");
  return response.data.data;
}

async function updateAccountProfile(payload: UpdateProfileInput) {
  const response = await api.patch<AccountProfileResponse>(
    "/account/profile",
    payload,
  );

  return response.data.data;
}

async function getAccountAddresses() {
  const response =
    await api.get<AccountAddressesResponse>("/account/addresses");

  return response.data.data.addresses;
}

async function createAccountAddress(payload: CreateAddressInput) {
  const response = await api.post("/account/addresses", payload);
  return response.data.data;
}

async function setDefaultAddress(addressId: string) {
  const response = await api.patch(`/account/addresses/${addressId}/default`);
  return response.data.data;
}

export function useAccountProfile() {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const hasHydrated = useAuthStore((state) => state.hasHydrated);

  return useQuery({
    queryKey: ["account-profile"],
    queryFn: getAccountProfile,
    enabled: hasHydrated && isAuthenticated,
  });
}

export function useUpdateAccountProfile() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateAccountProfile,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["account-profile"] });
    },
  });
}

export function useAccountAddresses() {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const hasHydrated = useAuthStore((state) => state.hasHydrated);

  return useQuery({
    queryKey: ["account-addresses"],
    queryFn: getAccountAddresses,
    enabled: hasHydrated && isAuthenticated,
  });
}

export function useCreateAccountAddress() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createAccountAddress,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["account-addresses"] });
    },
  });
}

export function useSetDefaultAddress() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: setDefaultAddress,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["account-addresses"] });
    },
  });
}
