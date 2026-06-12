export type DemoProductImage = {
  id: string;
  url: string;
  altText?: string;
  sortOrder?: number;
  isPrimary?: boolean;
};

export type DemoProductCategory = {
  id: string;
  name: string;
  slug: string;
};

export type DemoProductStatus = "ACTIVE" | "DRAFT" | "ARCHIVED";

export type DemoProductAvailability =
  | "IN_STOCK"
  | "LOW_STOCK"
  | "COMING_SOON"
  | "SOLD_OUT";

export type DemoProduct = {
  id: string;
  slug: string;
  name: string;
  sku: string;
  description: string;
  shortDescription: string;
  productType: string;
  status: DemoProductStatus;
  availability: DemoProductAvailability;
  priceCents: number;
  compareAtPriceCents?: number | null;
  categoryId: string;
  category: DemoProductCategory;
  strainType?: string;
  strengthLabel?: string;
  sizeLabel?: string;
  brand?: string;
  tags: string[];
  isFeatured?: boolean;
  isAgeRestricted?: boolean;
  isDeliveryAllowed?: boolean;
  isPickupAllowed?: boolean;
  sortOrder: number;
  images: DemoProductImage[];
};

export const demoProducts: DemoProduct[] = [
  {
    id: "prod-flower-001",
    slug: "indoor-premium-flower-35g",
    name: "Indoor Premium Flower 3.5g",
    sku: "FLOWER-IND-035",
    description:
      "Premium indoor flower with a clean catalogue presentation. A premium product profile with clear size, strength, and fulfilment details.",
    shortDescription: "Premium indoor flower with a refined store profile.",
    productType: "FLOWER",
    status: "ACTIVE",
    availability: "IN_STOCK",
    priceCents: 32000,
    compareAtPriceCents: null,
    categoryId: "cat-flower",
    category: { id: "cat-flower", name: "Flower", slug: "flower" },
    strainType: "Hybrid",
    strengthLabel: "Medium",
    sizeLabel: "3.5g",
    brand: "Premium Reserve",
    tags: ["Indoor", "Hybrid", "Premium"],
    isFeatured: true,
    isAgeRestricted: true,
    isDeliveryAllowed: true,
    isPickupAllowed: true,
    sortOrder: 1,
    images: [
      {
        id: "img-flower-1",
        url: "/images/demo/products/flower-1.png",
        altText: "Indoor Premium Flower",
        sortOrder: 1,
        isPrimary: true,
      },
    ],
  },
  {
    id: "prod-flower-002",
    slug: "greenhouse-hybrid-flower-5g",
    name: "Greenhouse Hybrid Flower 5g",
    sku: "FLOWER-HYB-050",
    description: "Greenhouse hybrid flower with a balanced product profile.",
    shortDescription: "Greenhouse hybrid flower with a clean retail profile.",
    productType: "FLOWER",
    status: "ACTIVE",
    availability: "IN_STOCK",
    priceCents: 42000,
    compareAtPriceCents: 46000,
    categoryId: "cat-flower",
    category: { id: "cat-flower", name: "Flower", slug: "flower" },
    strainType: "Hybrid",
    strengthLabel: "Medium",
    sizeLabel: "5g",
    brand: "Greenhouse Select",
    tags: ["Greenhouse", "Hybrid", "Flower"],
    isFeatured: true,
    isAgeRestricted: true,
    isDeliveryAllowed: true,
    isPickupAllowed: true,
    sortOrder: 2,
    images: [
      {
        id: "img-flower-2",
        url: "/images/demo/products/flower-4.png",
        altText: "Greenhouse Hybrid Flower",
        sortOrder: 1,
        isPrimary: true,
      },
    ],
  },
  {
    id: "prod-pre-roll-001",
    slug: "sunset-pre-roll-pack",
    name: "Sunset Pre-Roll Pack",
    sku: "PREROLL-SUN-003",
    description: "Ready-packed pre-roll product for a premium retail experience.",
    shortDescription: "A clean pre-roll pack for convenient checkout.",
    productType: "FLOWER",
    status: "ACTIVE",
    availability: "LOW_STOCK",
    priceCents: 21000,
    compareAtPriceCents: 24000,
    categoryId: "cat-pre-rolls",
    category: { id: "cat-pre-rolls", name: "Pre-Rolls", slug: "pre-rolls" },
    strainType: "Indica Leaning",
    strengthLabel: "Medium",
    sizeLabel: "3 pack",
    brand: "Sunset Reserve",
    tags: ["Pre-Rolls", "Packed", "Convenient"],
    isFeatured: true,
    isAgeRestricted: true,
    isDeliveryAllowed: true,
    isPickupAllowed: true,
    sortOrder: 3,
    images: [
      {
        id: "img-preroll-1",
        url: "/images/demo/products/pre-rolls-1.png",
        altText: "Sunset Pre-Roll Pack",
        sortOrder: 1,
        isPrimary: true,
      },
    ],
  },
  {
    id: "prod-pre-roll-002",
    slug: "classic-pre-roll-single",
    name: "Classic Pre-Roll Single",
    sku: "PREROLL-CLASSIC-001",
    description: "A single pre-roll option for simple ordering and quick checkout.",
    shortDescription: "Single pre-roll for a simple basket add-on.",
    productType: "FLOWER",
    status: "ACTIVE",
    availability: "IN_STOCK",
    priceCents: 8500,
    compareAtPriceCents: null,
    categoryId: "cat-pre-rolls",
    category: { id: "cat-pre-rolls", name: "Pre-Rolls", slug: "pre-rolls" },
    strainType: "Sativa Leaning",
    strengthLabel: "Light",
    sizeLabel: "1 unit",
    brand: "Store Essentials",
    tags: ["Pre-Roll", "Single", "Quick Add"],
    isFeatured: false,
    isAgeRestricted: true,
    isDeliveryAllowed: true,
    isPickupAllowed: true,
    sortOrder: 4,
    images: [
      {
        id: "img-preroll-2",
        url: "/images/demo/products/pre-rolls-4.png",
        altText: "Classic Pre-Roll Single",
        sortOrder: 1,
        isPrimary: true,
      },
    ],
  },
  {
    id: "prod-edible-001",
    slug: "mixed-fruit-gummies-10-pack",
    name: "Mixed Fruit Gummies 10 Pack",
    sku: "EDIBLE-GUM-010",
    description: "Packaged edible product with a modern retail presentation.",
    shortDescription: "Mixed fruit gummies in a premium retail pack.",
    productType: "EDIBLE",
    status: "ACTIVE",
    availability: "IN_STOCK",
    priceCents: 18000,
    compareAtPriceCents: null,
    categoryId: "cat-edibles",
    category: { id: "cat-edibles", name: "Edibles", slug: "edibles" },
    strainType: "Balanced",
    strengthLabel: "Light",
    sizeLabel: "10 pack",
    brand: "Canna Treats",
    tags: ["Edibles", "Gummies", "Fruit"],
    isFeatured: true,
    isAgeRestricted: true,
    isDeliveryAllowed: true,
    isPickupAllowed: true,
    sortOrder: 5,
    images: [
      {
        id: "img-edibles-1",
        url: "/images/demo/products/edibles-1.png",
        altText: "Mixed Fruit Gummies",
        sortOrder: 1,
        isPrimary: true,
      },
    ],
  },
  {
    id: "prod-edible-002",
    slug: "artisan-chocolate-bites",
    name: "Artisan Chocolate Bites",
    sku: "EDIBLE-CHOCO-006",
    description: "Premium chocolate-style edible product with a refined store profile.",
    shortDescription: "Chocolate-style bites with a premium product feel.",
    productType: "EDIBLE",
    status: "ACTIVE",
    availability: "IN_STOCK",
    priceCents: 16500,
    compareAtPriceCents: null,
    categoryId: "cat-edibles",
    category: { id: "cat-edibles", name: "Edibles", slug: "edibles" },
    strainType: "Balanced",
    strengthLabel: "Light",
    sizeLabel: "6 pieces",
    brand: "Canna Treats",
    tags: ["Chocolate", "Edible", "Dessert"],
    isFeatured: false,
    isAgeRestricted: true,
    isDeliveryAllowed: true,
    isPickupAllowed: true,
    sortOrder: 6,
    images: [
      {
        id: "img-edibles-2",
        url: "/images/demo/products/edibles-4.png",
        altText: "Artisan Chocolate Bites",
        sortOrder: 1,
        isPrimary: true,
      },
    ],
  },
  {
    id: "prod-oil-001",
    slug: "classic-cbd-oil-500mg",
    name: "Classic CBD Oil 500mg",
    sku: "OIL-CBD-500",
    description: "CBD oil product with clear strength, size, and ordering information.",
    shortDescription: "Classic CBD oil product for everyday catalogue display.",
    productType: "OIL",
    status: "ACTIVE",
    availability: "IN_STOCK",
    priceCents: 42000,
    compareAtPriceCents: null,
    categoryId: "cat-oils",
    category: { id: "cat-oils", name: "Oils", slug: "oils" },
    strainType: "CBD",
    strengthLabel: "500mg",
    sizeLabel: "30ml",
    brand: "Botanical Reserve",
    tags: ["CBD", "Oil", "Dropper"],
    isFeatured: true,
    isAgeRestricted: false,
    isDeliveryAllowed: true,
    isPickupAllowed: true,
    sortOrder: 7,
    images: [
      {
        id: "img-oils-1",
        url: "/images/demo/products/oils-1.png",
        altText: "Classic CBD Oil 500mg",
        sortOrder: 1,
        isPrimary: true,
      },
    ],
  },
  {
    id: "prod-oil-002",
    slug: "night-profile-cbd-oil-1000mg",
    name: "Night Profile CBD Oil 1000mg",
    sku: "OIL-CBD-1000-NIGHT",
    description: "A higher-strength CBD oil product with a premium profile.",
    shortDescription: "A premium CBD oil with a night profile label.",
    productType: "OIL",
    status: "ACTIVE",
    availability: "LOW_STOCK",
    priceCents: 69000,
    compareAtPriceCents: 75000,
    categoryId: "cat-oils",
    category: { id: "cat-oils", name: "Oils", slug: "oils" },
    strainType: "CBD",
    strengthLabel: "1000mg",
    sizeLabel: "30ml",
    brand: "Botanical Reserve",
    tags: ["CBD", "Oil", "Night Profile"],
    isFeatured: false,
    isAgeRestricted: false,
    isDeliveryAllowed: true,
    isPickupAllowed: true,
    sortOrder: 8,
    images: [
      {
        id: "img-oils-2",
        url: "/images/demo/products/oils-4.png",
        altText: "Night Profile CBD Oil",
        sortOrder: 1,
        isPrimary: true,
      },
    ],
  },
  {
    id: "prod-vape-001",
    slug: "botanical-vape-pen-mint",
    name: "Botanical Vape Pen Mint",
    sku: "VAPE-MINT-001",
    description: "Compact vape product with a clean customer-facing profile.",
    shortDescription: "A compact vape product with mint profile notes.",
    productType: "OTHER",
    status: "ACTIVE",
    availability: "IN_STOCK",
    priceCents: 38000,
    compareAtPriceCents: null,
    categoryId: "cat-vapes",
    category: { id: "cat-vapes", name: "Vapes", slug: "vapes" },
    strainType: "CBD",
    strengthLabel: "Standard",
    sizeLabel: "1 unit",
    brand: "Cloud Reserve",
    tags: ["Vape", "Mint", "Portable"],
    isFeatured: true,
    isAgeRestricted: true,
    isDeliveryAllowed: true,
    isPickupAllowed: true,
    sortOrder: 9,
    images: [
      {
        id: "img-vape-1",
        url: "/images/demo/products/vape-1.png",
        altText: "Botanical Vape Pen Mint",
        sortOrder: 1,
        isPrimary: true,
      },
    ],
  },
  {
    id: "prod-vape-002",
    slug: "botanical-vape-pen-berry",
    name: "Botanical Vape Pen Berry",
    sku: "VAPE-BERRY-001",
    description: "Berry-profile vape-style demo product for catalogue variety.",
    shortDescription: "Berry profile vape product for easy browsing.",
    productType: "OTHER",
    status: "ACTIVE",
    availability: "COMING_SOON",
    priceCents: 39000,
    compareAtPriceCents: null,
    categoryId: "cat-vapes",
    category: { id: "cat-vapes", name: "Vapes", slug: "vapes" },
    strainType: "CBD",
    strengthLabel: "Standard",
    sizeLabel: "1 unit",
    brand: "Cloud Reserve",
    tags: ["Vape", "Berry", "Coming Soon"],
    isFeatured: false,
    isAgeRestricted: true,
    isDeliveryAllowed: false,
    isPickupAllowed: true,
    sortOrder: 10,
    images: [
      {
        id: "img-vape-2",
        url: "/images/demo/products/vape-4.png",
        altText: "Botanical Vape Pen Berry",
        sortOrder: 1,
        isPrimary: true,
      },
    ],
  },
];
