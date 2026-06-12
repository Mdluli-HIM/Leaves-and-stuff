import { AdminCustomer } from "@/types/admin-customer";
import { Order } from "@/types/order";

function getCustomerKey(order: Order) {
  return order.userId || order.customerEmail || order.customerPhone;
}

export function buildAdminCustomers(orders: Order[]): AdminCustomer[] {
  const customerMap = new Map<string, AdminCustomer>();

  for (const order of orders) {
    const key = getCustomerKey(order);

    const existing = customerMap.get(key);

    if (!existing) {
      customerMap.set(key, {
        id: key,
        userId: order.userId,
        name: order.customerName,
        email: order.customerEmail,
        phone: order.customerPhone,
        totalOrders: 1,
        deliveryOrders: order.fulfillmentType === "DELIVERY" ? 1 : 0,
        pickupOrders: order.fulfillmentType === "PICKUP" ? 1 : 0,
        paidOrders: order.paymentStatus === "PAID" ? 1 : 0,
        unpaidOrders: order.paymentStatus === "UNPAID" ? 1 : 0,
        totalOrderValueCents: order.totalCents,
        paidSpendCents: order.paymentStatus === "PAID" ? order.totalCents : 0,
        unpaidValueCents:
          order.paymentStatus === "UNPAID" ? order.totalCents : 0,
        lastOrderAt: order.createdAt,
        lastOrderStatus: order.status,
        lastPaymentStatus: order.paymentStatus,
        cities: order.deliveryCity ? [order.deliveryCity] : [],
        orders: [order],
      });

      continue;
    }

    const isNewerOrder =
      new Date(order.createdAt).getTime() >
      new Date(existing.lastOrderAt).getTime();

    existing.totalOrders += 1;
    existing.deliveryOrders += order.fulfillmentType === "DELIVERY" ? 1 : 0;
    existing.pickupOrders += order.fulfillmentType === "PICKUP" ? 1 : 0;
    existing.paidOrders += order.paymentStatus === "PAID" ? 1 : 0;
    existing.unpaidOrders += order.paymentStatus === "UNPAID" ? 1 : 0;
    existing.totalOrderValueCents += order.totalCents;
    existing.paidSpendCents +=
      order.paymentStatus === "PAID" ? order.totalCents : 0;
    existing.unpaidValueCents +=
      order.paymentStatus === "UNPAID" ? order.totalCents : 0;
    existing.orders.push(order);

    if (order.deliveryCity && !existing.cities.includes(order.deliveryCity)) {
      existing.cities.push(order.deliveryCity);
    }

    if (isNewerOrder) {
      existing.lastOrderAt = order.createdAt;
      existing.lastOrderStatus = order.status;
      existing.lastPaymentStatus = order.paymentStatus;
    }
  }

  return Array.from(customerMap.values()).sort(
    (a, b) =>
      new Date(b.lastOrderAt).getTime() - new Date(a.lastOrderAt).getTime(),
  );
}
