"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { api } from "@/lib/api";
import {
  AdminStore,
  AdminStoreSettingsResponse,
  UpdateAdminStoreSettingsInput,
} from "@/types/admin-store";
import { useAdminAuthStore } from "@/store/admin-auth-store";

function normalizeStoreSettings(
  response: AdminStoreSettingsResponse,
): AdminStore {
  if ("store" in response.data) {
    return response.data.store;
  }

  return response.data;
}

async function getAdminStoreSettings() {
  const response = await api.get<AdminStoreSettingsResponse>(
    "/admin/store/settings",
  );

  return normalizeStoreSettings(response.data);
}

async function updateAdminStoreSettings(
  payload: UpdateAdminStoreSettingsInput,
) {
  const response = await api.patch<AdminStoreSettingsResponse>(
    "/admin/store/settings",
    payload,
  );

  return normalizeStoreSettings(response.data);
}

export function useAdminStoreSettings() {
  const isAdminAuthenticated = useAdminAuthStore(
    (state) => state.isAdminAuthenticated,
  );

  return useQuery({
    queryKey: ["admin-store-settings"],
    queryFn: getAdminStoreSettings,
    enabled: isAdminAuthenticated,
  });
}

export function useUpdateAdminStoreSettings() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateAdminStoreSettings,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-store-settings"] });
      queryClient.invalidateQueries({ queryKey: ["delivery-store"] });
      queryClient.invalidateQueries({ queryKey: ["store-settings"] });
    },
  });
}
