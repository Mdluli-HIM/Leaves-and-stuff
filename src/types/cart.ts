import { Product } from "./product";

export type CartItem = {
  id: string;
  cartId: string;
  productId: string;
  quantity: number;
  unitPriceCents: number;
  lineTotalCents: number;
  product?: Product;
  createdAt: string;
  updatedAt: string;
};

export type Cart = {
  id: string;
  userId: string;
  storeId: string;
  status: string;
  subtotalCents: number;
  totalItems: number;
  items: CartItem[];
  createdAt: string;
  updatedAt: string;
};

export type CartResponse = {
  success: boolean;
  message: string;
  data: {
    cart: Cart;
  };
};
