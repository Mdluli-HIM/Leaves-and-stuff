import { Product } from "./product";

export type OrderItem = {
  id: string;
  orderId: string;
  productId: string;
  productName: string;
  productSlug: string;
  productSku: string | null;
  quantity: number;
  unitPriceCents: number;
  lineTotalCents: number;
  product?: Product;
  createdAt: string;
  updatedAt: string;
};

export type Order = {
  id: string;
  orderNumber: string;
  userId: string;
  storeId: string;
  cartId: string | null;

  status:
    | "PENDING"
    | "CONFIRMED"
    | "PACKING"
    | "READY_FOR_PICKUP"
    | "OUT_FOR_DELIVERY"
    | "DELIVERED"
    | "COLLECTED"
    | "DELIVERY_FAILED"
    | "CANCELLED";

  fulfillmentType: "DELIVERY" | "PICKUP";

  paymentStatus: "UNPAID" | "PAID" | "FAILED" | "REFUNDED";
  paymentMethod:
    | "TAP_ON_DELIVERY"
    | "CASH_ON_DELIVERY"
    | "CARD_ON_PICKUP"
    | "CASH_ON_PICKUP";

  subtotalCents: number;
  deliveryFeeCents: number;
  discountCents: number;
  totalCents: number;

  customerName: string;
  customerEmail: string;
  customerPhone: string;

  deliveryAddressLine1: string | null;
  deliveryAddressLine2: string | null;
  deliveryCity: string | null;
  deliveryProvince: string | null;
  deliveryPostalCode: string | null;
  deliveryInstructions: string | null;
  deliveryLatitude: number | null;
  deliveryLongitude: number | null;
  deliveryDistanceKm: number | null;

  notes: string | null;

  stockReservedAt: string | null;
  stockReleasedAt: string | null;
  stockFinalizedAt: string | null;

  driverAssignedAt?: string | null;
  outForDeliveryAt?: string | null;
  deliveredAt?: string | null;
  failedDeliveryAt?: string | null;
  failedDeliveryReason?: string | null;
  driverNote?: string | null;

  items: OrderItem[];

  createdAt: string;
  updatedAt: string;
};

export type CheckoutResponse = {
  success: boolean;
  message: string;
  data: {
    order: Order;
  };
};

export type OrdersResponse = {
  success: boolean;
  message: string;
  data: {
    orders: Order[];
  };
};

export type OrderResponse = {
  success: boolean;
  message: string;
  data: {
    order: Order;
  };
};
