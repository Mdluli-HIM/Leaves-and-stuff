import { Order } from "./order";

export type AdminOrdersResponse = {
  success: boolean;
  message: string;
  data: {
    orders: Order[];
    pagination?: {
      page: number;
      limit: number;
      total: number;
      totalPages: number;
    };
  };
};

export type AdminOrderResponse = {
  success: boolean;
  message: string;
  data: {
    order: Order;
  };
};

export type UpdateOrderStatusInput = {
  orderId: string;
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
  note?: string;
};
