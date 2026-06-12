import { Order } from "./order";

export type DriverDelivery = Order & {
  driverId?: string | null;
  assignedDriverId?: string | null;
  assignedAt?: string | null;
  deliveryNote?: string | null;
};

export type DriverDeliveriesResponse = {
  success: boolean;
  message: string;
  data: {
    deliveries?: DriverDelivery[];
    orders?: DriverDelivery[];
  };
};

export type DriverDeliveryResponse = {
  success: boolean;
  message: string;
  data: {
    delivery?: DriverDelivery;
    order?: DriverDelivery;
  };
};

export type UpdateDriverDeliveryInput = {
  orderId: string;
  status: "OUT_FOR_DELIVERY" | "DELIVERED" | "DELIVERY_FAILED";
  note?: string;
  failedReason?: string;
};

export type ConfirmDriverPaymentInput = {
  orderId: string;
  method: "TAP_ON_DELIVERY" | "CASH_ON_DELIVERY";
  reference?: string;
  note?: string;
};
