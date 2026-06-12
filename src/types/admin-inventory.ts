import { Product } from "./product";

export type AdminInventoryStore = {
  id: string;
  name: string;
  slug: string;
  city: string;
  province: string;
};

export type AdminInventoryItem = {
  id: string;
  productId: string;
  storeId: string;
  quantityOnHand: number;
  quantityReserved: number;
  lowStockThreshold: number;
  isAvailable: boolean;
  createdAt: string;
  updatedAt: string;
  product: Product;
  store: AdminInventoryStore;
};

export type StockMovement = {
  id: string;
  productId: string;
  storeId: string;
  actorUserId: string | null;
  type: string;
  quantity: number;
  note: string | null;
  beforeQuantityOnHand: number;
  afterQuantityOnHand: number;
  beforeQuantityReserved: number;
  afterQuantityReserved: number;
  createdAt: string;
  product?: {
    id: string;
    name: string;
    slug: string;
    sku: string | null;
  };
  store?: AdminInventoryStore;
  actorUser?: {
    id: string;
    email: string;
    firstName: string;
    lastName: string;
    role: string;
  };
};

export type AdminInventoryResponse = {
  success: boolean;
  message: string;
  data: {
    inventory?: AdminInventoryItem[];
    items?: AdminInventoryItem[];
  };
};

export type AdminInventoryMovementsResponse = {
  success: boolean;
  message: string;
  data: {
    movements?: StockMovement[];
    stockMovements?: StockMovement[];
  };
};

export type UpdateInventoryInput = {
  inventoryId: string;
  quantityOnHand: number;
  quantityReserved: number;
  lowStockThreshold: number;
  isAvailable: boolean;
  note?: string;
};

export type InventoryItem = AdminInventoryItem;

export type AdjustProductInventoryInput = {
  productId: string;
  quantity: number;
  type: "RESTOCK" | "ADJUSTMENT" | "DAMAGE" | "LOSS";
  note?: string;
};
