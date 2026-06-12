"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { api } from "@/lib/api";
import {
  AdminDriver,
  AdminDriverResponse,
  AdminDriversResponse,
  AssignDriverInput,
  AssignDriverResponse,
  CreateDriverInput,
  UpdateDriverStatusInput,
} from "@/types/admin-driver";
import { useAdminAuthStore } from "@/store/admin-auth-store";

function normalizeDrivers(data: AdminDriversResponse["data"]) {
  return data.drivers ?? data.users ?? [];
}

function normalizeDriver(data: AdminDriverResponse["data"]) {
  const driver = data.driver ?? data.user;

  if (!driver) {
    throw new Error("Driver not found in response");
  }

  return driver;
}

async function getAdminDrivers() {
  const response = await api.get<AdminDriversResponse>("/admin/drivers");
  return normalizeDrivers(response.data.data);
}

async function createAdminDriver(payload: CreateDriverInput) {
  const response = await api.post<AdminDriverResponse>(
    "/admin/drivers",
    payload,
  );

  return normalizeDriver(response.data.data);
}

async function updateDriverStatus(payload: UpdateDriverStatusInput) {
  const response = await api.patch<AdminDriverResponse>(
    `/admin/drivers/${payload.driverId}/status`,
    {
      status: payload.status,
    },
  );

  return normalizeDriver(response.data.data);
}

async function assignDriverToOrder(payload: AssignDriverInput) {
  const response = await api.patch<AssignDriverResponse>(
    `/admin/orders/${payload.orderId}/assign-driver`,
    {
      driverId: payload.driverId,
      note: payload.note,
    },
  );

  return response.data.data.order;
}

export function useAdminDrivers() {
  const isAdminAuthenticated = useAdminAuthStore(
    (state) => state.isAdminAuthenticated,
  );

  return useQuery({
    queryKey: ["admin-drivers"],
    queryFn: getAdminDrivers,
    enabled: isAdminAuthenticated,
  });
}

export function useCreateAdminDriver() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createAdminDriver,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-drivers"] });
    },
  });
}

export function useUpdateDriverStatus() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateDriverStatus,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-drivers"] });
    },
  });
}

export function useAssignDriverToOrder() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: assignDriverToOrder,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-orders"] });
      queryClient.invalidateQueries({ queryKey: ["admin-drivers"] });
      queryClient.invalidateQueries({ queryKey: ["driver-deliveries"] });
    },
  });
}

export type { AdminDriver };
