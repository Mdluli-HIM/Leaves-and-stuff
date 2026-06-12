export type ProductImage = {
    id: string;
    productId: string;
    url: string;
    altText: string | null;
    sortOrder: number;
    isPrimary: boolean;
  };
  
  export type Category = {
    id: string;
    name: string;
    slug: string;
    description: string | null;
  };
  
  export type Product = {
    id: string;
    categoryId: string;
    name: string;
    slug: string;
    sku: string | null;
    description: string | null;
    shortDescription: string | null;
    productType: string;
    status: "DRAFT" | "ACTIVE" | "ARCHIVED";
    availability: "IN_STOCK" | "LOW_STOCK" | "SOLD_OUT" | "COMING_SOON";
    priceCents: number;
    compareAtPriceCents: number | null;
    strainType: string | null;
    strengthLabel: string | null;
    sizeLabel: string | null;
    brand: string | null;
    tags: string[];
    isFeatured: boolean;
    isAgeRestricted: boolean;
    isDeliveryAllowed: boolean;
    isPickupAllowed: boolean;
    sortOrder: number;
    images: ProductImage[];
    category?: Category;
  };
  