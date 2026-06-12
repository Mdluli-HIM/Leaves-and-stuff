import { Order } from "./order";

export type AdminDriver = {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  phone: string | null;
  role: "DRIVER" | string;
  status: "ACTIVE" | "DISABLED" | "SUSPENDED" | string;
  createdAt?: string;
  updatedAt?: string;
  assignedOrders?: Order[];
};

export type AdminDriversResponse = {
  success: boolean;
  message: string;
  data: {
    drivers?: AdminDriver[];
    users?: AdminDriver[];
  };
};

export type AdminDriverResponse = {
  success: boolean;
  message: string;
  data: {
    driver?: AdminDriver;
    user?: AdminDriver;
  };
};

export type CreateDriverInput = {
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  password: string;
};

export type UpdateDriverStatusInput = {
  driverId: string;
  status: "ACTIVE" | "DISABLED" | "SUSPENDED";
};

export type AssignDriverInput = {
  orderId: string;
  driverId: string;
  note?: string;
};

export type AssignDriverResponse = {
  success: boolean;
  message: string;
  data: {
    order: Order;
  };
};
