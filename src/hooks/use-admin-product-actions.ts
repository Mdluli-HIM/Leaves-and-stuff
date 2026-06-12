"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "@/lib/api";

export type UpdateAdminProductInput = {
  productId: string;
  categoryId: string;
  name: string;
  slug: string;
  sku?: string;
  description?: string;
  shortDescription?: string;
  productType: "FLOWER" | "EDIBLE" | "OIL" | "ACCESSORY" | "OTHER";
  status: "DRAFT" | "ACTIVE" | "ARCHIVED";
  availability: "IN_STOCK" | "LOW_STOCK" | "COMING_SOON" | "SOLD_OUT";
  priceCents: number;
  compareAtPriceCents?: number | null;
  strainType?: string;
  strengthLabel?: string;
  sizeLabel?: string;
  brand?: string;
  tags: string[];
  isFeatured: boolean;
  isAgeRestricted: boolean;
  isDeliveryAllowed: boolean;
  isPickupAllowed: boolean;
  sortOrder: number;
  images: {
    url: string;
    altText?: string;
    sortOrder: number;
    isPrimary: boolean;
  }[];
};

async function updateAdminProduct(payload: UpdateAdminProductInput) {
  const { productId, ...body } = payload;

  const response = await api.patch(`/admin/products/${productId}`, body);

  return response.data.data;
}

export function useUpdateAdminProduct() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateAdminProduct,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["products"] });
      queryClient.invalidateQueries({ queryKey: ["admin-inventory"] });
    },
  });
}
