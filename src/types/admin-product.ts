import { Product } from "./product";

export type AdminProductsResponse = {
  success: boolean;
  message: string;
  data: {
    products: Product[];
    pagination?: {
      page: number;
      limit: number;
      total: number;
      totalPages: number;
    };
  };
};

export type CreateAdminProductInput = {
  categoryId: string;
  name: string;
  slug?: string;
  sku?: string;
  description: string;
  shortDescription: string;
  productType: "FLOWER" | "EDIBLE" | "OIL" | "ACCESSORY" | "OTHER";
  status: "DRAFT" | "ACTIVE" | "ARCHIVED";
  availability: "IN_STOCK" | "LOW_STOCK" | "SOLD_OUT";
  priceCents: number;
  compareAtPriceCents?: number;
  strainType?: string;
  strengthLabel?: string;
  sizeLabel?: string;
  brand?: string;
  tags?: string[];
  isFeatured?: boolean;
  isAgeRestricted?: boolean;
  isDeliveryAllowed?: boolean;
  isPickupAllowed?: boolean;
};

export type AdminProductResponse = {
  success: boolean;
  message: string;
  data: {
    product: Product;
  };
};
