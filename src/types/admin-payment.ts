import { Order } from "./order";

export type Payment = {
  id: string;
  orderId: string;
  amountCents: number;
  method:
    | "TAP_ON_DELIVERY"
    | "CASH_ON_DELIVERY"
    | "CARD_ON_PICKUP"
    | "CASH_ON_PICKUP"
    | string;
  status: "UNPAID" | "PAID" | "FAILED" | "REFUNDED" | string;
  reference: string | null;
  note: string | null;
  collectedById: string | null;
  paidAt: string | null;
  createdAt: string;
  updatedAt: string;
};

export type ConfirmAdminPaymentInput = {
  orderId: string;
  method:
    | "TAP_ON_DELIVERY"
    | "CASH_ON_DELIVERY"
    | "CARD_ON_PICKUP"
    | "CASH_ON_PICKUP";
  amountCents: number;
  reference?: string;
  note?: string;
};

export type ConfirmAdminPaymentResponse = {
  success: boolean;
  message: string;
  data: {
    order?: Order;
    payment?: Payment;
  };
};

export type OrderPaymentsResponse = {
  success: boolean;
  message: string;
  data: {
    payments?: Payment[];
  };
};
