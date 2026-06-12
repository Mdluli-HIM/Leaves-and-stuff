import { Order } from "./order";

export type AdminCustomer = {
  id: string;
  name: string;
  email: string;
  phone: string;
  userId: string;
  totalOrders: number;
  deliveryOrders: number;
  pickupOrders: number;
  paidOrders: number;
  unpaidOrders: number;
  totalOrderValueCents: number;
  paidSpendCents: number;
  unpaidValueCents: number;
  lastOrderAt: string;
  lastOrderStatus: Order["status"];
  lastPaymentStatus: Order["paymentStatus"];
  cities: string[];
  orders: Order[];
};
