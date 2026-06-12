import { demoProducts } from "@/lib/demo/demo-products";
import type {
  AxiosAdapter,
  AxiosResponse,
  InternalAxiosRequestConfig,
} from "axios";

type DemoProduct = {
  id: string;
  slug: string;
  name: string;
  sku: string;
  description: string;
  shortDescription: string;
  productType: "FLOWER" | "EDIBLE" | "OIL" | "ACCESSORY" | "OTHER";
  status: "ACTIVE" | "DRAFT" | "ARCHIVED";
  availability: "IN_STOCK" | "LOW_STOCK" | "COMING_SOON" | "SOLD_OUT";
  priceCents: number;
  compareAtPriceCents: number | null;
  categoryId: string;
  category: {
    id: string;
    name: string;
    slug: string;
  };
  strainType?: string;
  strengthLabel?: string;
  sizeLabel?: string;
  brand?: string;
  tags: string[];
  isFeatured: boolean;
  isAgeRestricted: boolean;
  isDeliveryAllowed: boolean;
  isPickupAllowed: boolean;
  sortOrder: number;
  images: {
    id: string;
    url: string;
    altText: string;
    sortOrder: number;
    isPrimary: boolean;
  }[];
};

type DemoOrder = {
  id: string;
  orderNumber: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  deliveryCity: string;
  deliveryAddress?: string;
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
  paymentStatus: "UNPAID" | "PAID" | "REFUNDED";
  paymentMethod:
    | "TAP_ON_DELIVERY"
    | "CASH_ON_DELIVERY"
    | "CARD_ON_PICKUP"
    | "CASH_ON_PICKUP";
  fulfillmentType: "DELIVERY" | "PICKUP";
  totalCents: number;
  createdAt: string;
  updatedAt: string;
  assignedDriverId?: string | null;
  items: {
    id: string;
    productId: string;
    productName: string;
    quantity: number;
    priceCents: number;
    lineTotalCents: number;
  }[];
};

type DemoDriver = {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  status: "ACTIVE" | "INACTIVE";
};

type DemoCustomer = {
  id: string;
  name: string;
  email: string;
  phone: string;
  city: string;
  ordersCount: number;
  paidSpendCents: number;
  unpaidCents: number;
  deliveryOrders: number;
  pickupOrders: number;
  unpaidOrders: number;
  lastOrderStatus: string;
  lastOrderDate: string;
  isRepeatCustomer: boolean;
  isNewCustomer: boolean;
};

type DemoInventoryItem = {
  id: string;
  productId: string;
  quantityOnHand: number;
  quantityReserved: number;
  lowStockThreshold: number;
  isAvailable: boolean;
  product: DemoProduct;
  store: {
    id: string;
    name: string;
  };
};

type DemoState = {
  products: DemoProduct[];
  categories: {
    id: string;
    name: string;
    slug: string;
  }[];
  orders: DemoOrder[];
  drivers: DemoDriver[];
  customers: DemoCustomer[];
  inventory: DemoInventoryItem[];
  stockMovements: {
    id: string;
    productId: string;
    product?: {
      name: string;
    };
    type: string;
    quantity: number;
    note: string;
    createdAt: string;
  }[];
  cart: {
    id: string;
    items: {
      id: string;
      productId: string;
      product: DemoProduct;
      quantity: number;
      priceCents: number;
      lineTotalCents: number;
    }[];
    subtotalCents: number;
    totalCents: number;
  };
  profile: {
    displayName: string;
    defaultPhone: string;
    preferredContactMethod: string;
    marketingOptIn: boolean;
  };
  addresses: {
    id: string;
    label: string;
    recipientName: string;
    phone: string;
    addressLine1: string;
    addressLine2: string;
    city: string;
    province: string;
    postalCode: string;
    deliveryInstructions: string;
    isDefault: boolean;
  }[];
  settings: {
    storeName: string;
    storeEmail: string;
    storePhone: string;
    storeAddress: string;
    deliveryRadiusKm: number;
    minimumOrderCents: number;
    acceptTapOnDelivery: boolean;
    acceptCashOnDelivery: boolean;
    autoAcceptOrders: boolean;
  };
};

const demoStorageKey = "premium-cannabis-demo-state-v6";

function nowIso() {
  return new Date().toISOString();
}

function createInitialDemoState(): DemoState {
  const categories = [
    { id: "cat-flower", name: "Flower", slug: "flower" },
    { id: "cat-pre-rolls", name: "Pre-Rolls", slug: "pre-rolls" },
    { id: "cat-edibles", name: "Edibles", slug: "edibles" },
    { id: "cat-oils", name: "Oils", slug: "oils" },
    { id: "cat-vapes", name: "Vapes", slug: "vapes" },
  ];

  const productImage = (fileName: string) =>
    `/images/demo/products/${fileName}`;

  const makeImage = (
    id: string,
    fileName: string,
    altText: string,
    sortOrder = 1,
    isPrimary = sortOrder === 1,
  ) => ({
    id,
    url: productImage(fileName),
    altText,
    sortOrder,
    isPrimary,
  });

  const products = [...demoProducts] as unknown as DemoProduct[];

  const orders: DemoOrder[] = [
    {
      id: "order-001",
      orderNumber: "ORD-20260603-XPXLJ8",
      customerName: "API Customer",
      customerEmail: "customer+1780366401247@test.com",
      customerPhone: "+27821234567",
      deliveryCity: "Johannesburg",
      deliveryAddress: "Barberton, Mpumalanga, South Africa",
      status: "CONFIRMED",
      paymentStatus: "UNPAID",
      paymentMethod: "TAP_ON_DELIVERY",
      fulfillmentType: "DELIVERY",
      totalCents: 106500,
      createdAt: "2026-06-03T17:17:52.000Z",
      updatedAt: "2026-06-03T17:17:52.000Z",
      assignedDriverId: "driver-001",
      items: [
        {
          id: "order-item-001",
          productId: "prod-flower-001",
          productName: "Indoor Premium Flower 3.5g",
          quantity: 2,
          priceCents: 32000,
          lineTotalCents: 64000,
        },
        {
          id: "order-item-002",
          productId: "prod-edible-001",
          productName: "Mixed Fruit Gummies 10 Pack",
          quantity: 1,
          priceCents: 18000,
          lineTotalCents: 18000,
        },
        {
          id: "order-item-003",
          productId: "prod-oil-001",
          productName: "Classic CBD Oil 500mg",
          quantity: 1,
          priceCents: 42000,
          lineTotalCents: 42000,
        },
      ],
    },
    {
      id: "order-002",
      orderNumber: "ORD-20260604-VK92MS",
      customerName: "Marcus Mdluli",
      customerEmail: "customer@test.com",
      customerPhone: "+27821234567",
      deliveryCity: "Johannesburg",
      deliveryAddress: "45 Demo Street, Johannesburg",
      status: "DELIVERED",
      paymentStatus: "PAID",
      paymentMethod: "TAP_ON_DELIVERY",
      fulfillmentType: "DELIVERY",
      totalCents: 55000,
      createdAt: "2026-06-04T10:22:13.000Z",
      updatedAt: "2026-06-04T12:10:00.000Z",
      assignedDriverId: "driver-001",
      items: [
        {
          id: "order-item-004",
          productId: "prod-flower-002",
          productName: "Sunset Pre-Roll Pack",
          quantity: 1,
          priceCents: 21000,
          lineTotalCents: 21000,
        },
        {
          id: "order-item-005",
          productId: "prod-accessory-001",
          productName: "Premium Metal Grinder",
          quantity: 1,
          priceCents: 16000,
          lineTotalCents: 16000,
        },
        {
          id: "order-item-006",
          productId: "prod-edible-001",
          productName: "Mixed Fruit Gummies 10 Pack",
          quantity: 1,
          priceCents: 18000,
          lineTotalCents: 18000,
        },
      ],
    },
    {
      id: "order-003",
      orderNumber: "ORD-20260605-MK92LP",
      customerName: "Store Customer",
      customerEmail: "demo@test.com",
      customerPhone: "+27835550111",
      deliveryCity: "Pretoria",
      deliveryAddress: "8 Market Road, Pretoria",
      status: "PENDING",
      paymentStatus: "UNPAID",
      paymentMethod: "CASH_ON_DELIVERY",
      fulfillmentType: "DELIVERY",
      totalCents: 18000,
      createdAt: "2026-06-05T08:10:00.000Z",
      updatedAt: "2026-06-05T08:10:00.000Z",
      assignedDriverId: null,
      items: [
        {
          id: "order-item-007",
          productId: "prod-edible-001",
          productName: "Mixed Fruit Gummies 10 Pack",
          quantity: 1,
          priceCents: 18000,
          lineTotalCents: 18000,
        },
      ],
    },
    {
      id: "order-004",
      orderNumber: "ORD-20260605-PR21CT",
      customerName: "Rosebank Customer",
      customerEmail: "rosebank@test.com",
      customerPhone: "+27836660000",
      deliveryCity: "Johannesburg",
      deliveryAddress: "177 Oxford Road, Rosebank",
      status: "OUT_FOR_DELIVERY",
      paymentStatus: "UNPAID",
      paymentMethod: "TAP_ON_DELIVERY",
      fulfillmentType: "DELIVERY",
      totalCents: 69000,
      createdAt: "2026-06-05T09:05:00.000Z",
      updatedAt: "2026-06-05T09:40:00.000Z",
      assignedDriverId: "driver-002",
      items: [
        {
          id: "order-item-008",
          productId: "prod-oil-002",
          productName: "Night Profile CBD Oil 1000mg",
          quantity: 1,
          priceCents: 69000,
          lineTotalCents: 69000,
        },
      ],
    },
    {
      id: "order-005",
      orderNumber: "ORD-20260605-PICKUP",
      customerName: "Pickup Customer",
      customerEmail: "pickup@test.com",
      customerPhone: "+27834441212",
      deliveryCity: "Johannesburg",
      deliveryAddress: "Store Pickup",
      status: "READY_FOR_PICKUP",
      paymentStatus: "PAID",
      paymentMethod: "CARD_ON_PICKUP",
      fulfillmentType: "PICKUP",
      totalCents: 30500,
      createdAt: "2026-06-05T09:30:00.000Z",
      updatedAt: "2026-06-05T10:05:00.000Z",
      assignedDriverId: null,
      items: [
        {
          id: "order-item-009",
          productId: "prod-skin-001",
          productName: "Hemp Hand Cream",
          quantity: 1,
          priceCents: 14500,
          lineTotalCents: 14500,
        },
        {
          id: "order-item-010",
          productId: "prod-accessory-001",
          productName: "Premium Metal Grinder",
          quantity: 1,
          priceCents: 16000,
          lineTotalCents: 16000,
        },
      ],
    },
    {
      id: "order-006",
      orderNumber: "ORD-20260604-FAILED",
      customerName: "Sandton Customer",
      customerEmail: "sandton@test.com",
      customerPhone: "+27830001111",
      deliveryCity: "Sandton",
      deliveryAddress: "22 Alice Lane, Sandton",
      status: "DELIVERY_FAILED",
      paymentStatus: "UNPAID",
      paymentMethod: "TAP_ON_DELIVERY",
      fulfillmentType: "DELIVERY",
      totalCents: 39000,
      createdAt: "2026-06-04T15:00:00.000Z",
      updatedAt: "2026-06-04T17:00:00.000Z",
      assignedDriverId: "driver-002",
      items: [
        {
          id: "order-item-011",
          productId: "prod-vape-001",
          productName: "Botanical Vape Pen Mint",
          quantity: 1,
          priceCents: 38000,
          lineTotalCents: 38000,
        },
      ],
    },
  ];

  const drivers: DemoDriver[] = [
    {
      id: "driver-001",
      firstName: "Delivery",
      lastName: "Driver",
      email: "driver@test.com",
      phone: "+27831234567",
      status: "ACTIVE",
    },
    {
      id: "driver-002",
      firstName: "Store",
      lastName: "Runner",
      email: "runner@test.com",
      phone: "+27835552222",
      status: "ACTIVE",
    },
    {
      id: "driver-003",
      firstName: "North",
      lastName: "Route",
      email: "north.route@test.com",
      phone: "+27837778888",
      status: "INACTIVE",
    },
  ];

  const customers: DemoCustomer[] = [
    {
      id: "customer-001",
      name: "API Customer",
      email: "customer+1780366401247@test.com",
      phone: "+27821234567",
      city: "Johannesburg",
      ordersCount: 3,
      paidSpendCents: 163000,
      unpaidCents: 106500,
      deliveryOrders: 3,
      pickupOrders: 0,
      unpaidOrders: 1,
      lastOrderStatus: "CONFIRMED",
      lastOrderDate: "2026-06-03T17:17:52.000Z",
      isRepeatCustomer: true,
      isNewCustomer: false,
    },
    {
      id: "customer-002",
      name: "Marcus Mdluli",
      email: "customer@test.com",
      phone: "+27821234567",
      city: "Johannesburg",
      ordersCount: 2,
      paidSpendCents: 55000,
      unpaidCents: 0,
      deliveryOrders: 2,
      pickupOrders: 0,
      unpaidOrders: 0,
      lastOrderStatus: "DELIVERED",
      lastOrderDate: "2026-06-04T12:10:00.000Z",
      isRepeatCustomer: true,
      isNewCustomer: false,
    },
    {
      id: "customer-003",
      name: "Rosebank Customer",
      email: "rosebank@test.com",
      phone: "+27836660000",
      city: "Johannesburg",
      ordersCount: 1,
      paidSpendCents: 0,
      unpaidCents: 69000,
      deliveryOrders: 1,
      pickupOrders: 0,
      unpaidOrders: 1,
      lastOrderStatus: "OUT_FOR_DELIVERY",
      lastOrderDate: "2026-06-05T09:05:00.000Z",
      isRepeatCustomer: false,
      isNewCustomer: true,
    },
    {
      id: "customer-004",
      name: "Pickup Customer",
      email: "pickup@test.com",
      phone: "+27834441212",
      city: "Johannesburg",
      ordersCount: 1,
      paidSpendCents: 30500,
      unpaidCents: 0,
      deliveryOrders: 0,
      pickupOrders: 1,
      unpaidOrders: 0,
      lastOrderStatus: "READY_FOR_PICKUP",
      lastOrderDate: "2026-06-05T09:30:00.000Z",
      isRepeatCustomer: false,
      isNewCustomer: true,
    },
  ];

  const inventorySeed: Record<string, [number, number, number, boolean]> = {
    "prod-flower-001": [28, 5, 8, true],
    "prod-flower-002": [16, 3, 6, true],
    "prod-pre-roll-001": [6, 3, 5, true],
    "prod-pre-roll-002": [34, 7, 10, true],
    "prod-edible-001": [42, 8, 10, true],
    "prod-edible-002": [18, 2, 6, true],
    "prod-oil-001": [24, 4, 5, true],
    "prod-oil-002": [5, 1, 5, true],
    "prod-vape-001": [14, 2, 4, true],
    "prod-vape-002": [0, 0, 3, false],
  };

  const inventory: DemoInventoryItem[] = products.map((product) => {
    const [quantityOnHand, quantityReserved, lowStockThreshold, isAvailable] =
      inventorySeed[product.id] || [10, 0, 5, true];

    return {
      id: `inventory-${product.id}`,
      productId: product.id,
      quantityOnHand,
      quantityReserved,
      lowStockThreshold,
      isAvailable,
      product,
      store: {
        id: "store-001",
        name: "Leaves N Stuff Medical",
      },
    };
  });

  return {
    products,
    categories,
    orders,
    drivers,
    customers,
    inventory,
    stockMovements: [
      {
        id: "movement-001",
        productId: "prod-flower-001",
        product: { name: "Indoor Premium Flower 3.5g" },
        type: "RESTOCK",
        quantity: 20,
        note: "Johannesburg store restock received.",
        createdAt: nowIso(),
      },
      {
        id: "movement-002",
        productId: "prod-edible-001",
        product: { name: "Mixed Fruit Gummies 10 Pack" },
        type: "ADJUSTMENT",
        quantity: 8,
        note: "Reserved stock reconciled after weekend orders.",
        createdAt: nowIso(),
      },
      {
        id: "movement-003",
        productId: "prod-pet-001",
        product: { name: "Pet CBD Drops Small" },
        type: "LOW_STOCK",
        quantity: 4,
        note: "Low stock threshold reached.",
        createdAt: nowIso(),
      },
    ],
    cart: {
      id: "cart-demo",
      items: [
        {
          id: "cart-item-demo-001",
          productId: "prod-edible-001",
          product: products[2],
          quantity: 1,
          priceCents: products[2].priceCents,
          lineTotalCents: products[2].priceCents,
        },
        {
          id: "cart-item-demo-002",
          productId: "prod-accessory-002",
          product: products[12],
          quantity: 2,
          priceCents: products[12].priceCents,
          lineTotalCents: products[12].priceCents * 2,
        },
      ],
      subtotalCents: products[2].priceCents + products[12].priceCents * 2,
      totalCents: products[2].priceCents + products[12].priceCents * 2,
    },
    profile: {
      displayName: "Marcus Mdluli",
      defaultPhone: "+27821234567",
      preferredContactMethod: "WHATSAPP",
      marketingOptIn: true,
    },
    addresses: [
      {
        id: "address-001",
        label: "Home",
        recipientName: "Marcus Mdluli",
        phone: "+27821234567",
        addressLine1: "123 Demo Street",
        addressLine2: "Apartment 4",
        city: "Johannesburg",
        province: "Gauteng",
        postalCode: "2001",
        deliveryInstructions: "Call on arrival.",
        isDefault: true,
      },
      {
        id: "address-002",
        label: "Office",
        recipientName: "Marcus Mdluli",
        phone: "+27821234567",
        addressLine1: "45 Rosebank Avenue",
        addressLine2: "Reception desk",
        city: "Johannesburg",
        province: "Gauteng",
        postalCode: "2196",
        deliveryInstructions: "Leave with reception after calling.",
        isDefault: false,
      },
    ],
    settings: {
      storeName: "Leaves N Stuff Medical",
      storeEmail: "hello@Leaves N Stuffmed.co.za",
      storePhone: "+27 82 777 9650",
      storeAddress: "Barberton, Mpumalanga, South Africa",
      deliveryRadiusKm: 10,
      minimumOrderCents: 15000,
      acceptTapOnDelivery: true,
      acceptCashOnDelivery: true,
      autoAcceptOrders: false,
    },
  };
}

function readState(): DemoState {
  if (typeof window === "undefined") {
    return createInitialDemoState();
  }

  const saved = window.localStorage.getItem(demoStorageKey);

  if (!saved) {
    const initial = createInitialDemoState();
    window.localStorage.setItem(demoStorageKey, JSON.stringify(initial));
    return initial;
  }

  try {
    return JSON.parse(saved) as DemoState;
  } catch {
    const initial = createInitialDemoState();
    window.localStorage.setItem(demoStorageKey, JSON.stringify(initial));
    return initial;
  }
}

function writeState(state: DemoState) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(demoStorageKey, JSON.stringify(state));
}

function parseBody(data: unknown): Record<string, unknown> {
  if (!data) return {};

  if (typeof data === "string") {
    try {
      return JSON.parse(data) as Record<string, unknown>;
    } catch {
      return {};
    }
  }

  if (typeof data === "object") {
    return data as Record<string, unknown>;
  }

  return {};
}

function ok<T>(
  config: InternalAxiosRequestConfig,
  data: T,
  message = "Demo request successful",
): AxiosResponse<{
  success: boolean;
  message: string;
  data: T;
}> {
  return {
    data: {
      success: true,
      message,
      data,
    },
    status: 200,
    statusText: "OK",
    headers: {},
    config,
    request: {},
  };
}

function created<T>(
  config: InternalAxiosRequestConfig,
  data: T,
): AxiosResponse<{
  success: boolean;
  message: string;
  data: T;
}> {
  return {
    data: {
      success: true,
      message: "Demo resource created",
      data,
    },
    status: 201,
    statusText: "Created",
    headers: {},
    config,
    request: {},
  };
}

function getPath(config: InternalAxiosRequestConfig) {
  const url = new URL(config.url || "/", "http://demo.local");
  return url.pathname.replace(/^\/api\/v1/, "");
}

function getAdminDashboard(state: DemoState) {
  const paidOrders = state.orders.filter(
    (order) => order.paymentStatus === "PAID",
  );

  const pendingOrders = state.orders.filter(
    (order) => order.status === "PENDING",
  );

  const activeDeliveries = state.orders.filter(
    (order) => order.status === "OUT_FOR_DELIVERY",
  );

  const unpaidOrders = state.orders.filter(
    (order) => order.paymentStatus === "UNPAID",
  );

  return {
    totalOrders: state.orders.length,
    paidRevenueCents: paidOrders.reduce(
      (sum, order) => sum + order.totalCents,
      0,
    ),
    pendingOrders: pendingOrders.length,
    activeDeliveries: activeDeliveries.length,
    unpaidOrders: unpaidOrders.length,
    recentOrders: state.orders,
  };
}

function rebuildCartTotals(state: DemoState) {
  const subtotalCents = state.cart.items.reduce(
    (sum, item) => sum + item.lineTotalCents,
    0,
  );

  state.cart.subtotalCents = subtotalCents;
  state.cart.totalCents = subtotalCents;
}

export const demoApiAdapter: AxiosAdapter = async (config) => {
  const method = (config.method || "get").toUpperCase();
  const path = getPath(config);
  const body = parseBody(config.data);
  const state = readState();

  await new Promise((resolve) => setTimeout(resolve, 250));

  if (method === "POST" && path === "/auth/login") {
    const email = String(body.email || "customer@test.com");

    const isAdmin = email.includes("admin");
    const isDriver = email.includes("driver");

    return ok(config, {
      user: {
        id: isAdmin ? "admin-demo" : isDriver ? "driver-demo" : "customer-demo",
        email,
        firstName: isAdmin ? "Store" : isDriver ? "Delivery" : "Marcus",
        lastName: isAdmin ? "Owner" : isDriver ? "Driver" : "Mdluli",
        phone: isDriver ? "+27831234567" : "+27821234567",
        role: isAdmin ? "SUPER_ADMIN" : isDriver ? "DRIVER" : "CUSTOMER",
        status: "ACTIVE",
        createdAt: nowIso(),
        updatedAt: nowIso(),
      },
      accessToken: "demo-access-token",
    });
  }

  if (method === "POST" && path === "/auth/register") {
    return created(config, {
      user: {
        id: "customer-demo",
        email: String(body.email || "customer@test.com"),
        firstName: String(body.firstName || "Marcus"),
        lastName: String(body.lastName || "Mdluli"),
        phone: String(body.phone || "+27821234567"),
        role: "CUSTOMER",
        status: "ACTIVE",
        createdAt: nowIso(),
        updatedAt: nowIso(),
      },
      accessToken: "demo-access-token",
    });
  }

  if (method === "GET" && path === "/products") {
    const products = state.products
      .filter((product) => product.status === "ACTIVE")
      .sort((a, b) => a.sortOrder - b.sortOrder);

    return ok(config, {
      products,
      items: products,
      total: products.length,
    });
  }

  if (method === "GET" && path.startsWith("/products/")) {
    const slugOrId = decodeURIComponent(
      path.split("/").filter(Boolean).at(-1) || "",
    );
    const product =
      state.products.find((item) => item.slug === slugOrId) ||
      state.products.find((item) => item.id === slugOrId) ||
      null;

    return ok(config, {
      product,
      relatedProducts: state.products
        .filter((item) => item.id !== product?.id)
        .slice(0, 4),
    });
  }

  if (method === "GET" && path === "/categories") {
    return ok(config, state.categories);
  }

  if (method === "GET" && path === "/cart") {
    return ok(config, state.cart);
  }

  if (method === "POST" && (path === "/cart/items" || path === "/cart/add")) {
    const productId = String(body.productId || "");
    const quantity = Number(body.quantity || 1);
    const product = state.products.find((item) => item.id === productId);

    if (product) {
      const existing = state.cart.items.find(
        (item) => item.productId === productId,
      );

      if (existing) {
        existing.quantity += quantity;
        existing.lineTotalCents = existing.quantity * existing.priceCents;
      } else {
        state.cart.items.push({
          id: `cart-item-${Date.now()}`,
          productId,
          product,
          quantity,
          priceCents: product.priceCents,
          lineTotalCents: product.priceCents * quantity,
        });
      }
    }

    rebuildCartTotals(state);
    writeState(state);

    return ok(config, state.cart);
  }

  if (method === "DELETE" && path.startsWith("/cart/items/")) {
    const cartItemId = path.split("/").filter(Boolean).at(-1);

    state.cart.items = state.cart.items.filter(
      (item) => item.id !== cartItemId,
    );

    rebuildCartTotals(state);
    writeState(state);

    return ok(config, state.cart);
  }

  if (method === "GET" && path === "/account/profile") {
    return ok(config, {
      user: {
        id: "customer-demo",
        email: "customer@test.com",
        firstName: "Marcus",
        lastName: "Mdluli",
        phone: "+27821234567",
        role: "CUSTOMER",
        status: "ACTIVE",
      },
      profile: state.profile,
      addresses: state.addresses,
    });
  }

  if (method === "PATCH" && path === "/account/profile") {
    state.profile = {
      ...state.profile,
      ...body,
    } as DemoState["profile"];

    writeState(state);

    return ok(config, state.profile);
  }

  if (method === "GET" && path === "/account/addresses") {
    return ok(config, state.addresses);
  }

  if (method === "POST" && path === "/account/addresses") {
    const address = {
      id: `address-${Date.now()}`,
      label: String(body.label || "Home"),
      recipientName: String(body.recipientName || "Marcus Mdluli"),
      phone: String(body.phone || "+27821234567"),
      addressLine1: String(body.addressLine1 || "123 Demo Street"),
      addressLine2: String(body.addressLine2 || ""),
      city: String(body.city || "Johannesburg"),
      province: String(body.province || "Gauteng"),
      postalCode: String(body.postalCode || "2001"),
      deliveryInstructions: String(body.deliveryInstructions || ""),
      isDefault: Boolean(body.isDefault),
    };

    state.addresses.push(address);
    writeState(state);

    return created(config, address);
  }

  if (method === "GET" && path === "/orders") {
    return ok(config, state.orders);
  }

  if (method === "GET" && path === "/admin/dashboard") {
    return ok(config, getAdminDashboard(state));
  }

  if (method === "GET" && path === "/admin/orders") {
    return ok(config, state.orders);
  }

  if (method === "GET" && path.startsWith("/admin/orders/")) {
    const orderId = path.split("/").filter(Boolean).at(-1);
    return ok(
      config,
      state.orders.find((order) => order.id === orderId) || null,
    );
  }

  if (
    method === "PATCH" &&
    path.includes("/admin/orders/") &&
    path.endsWith("/status")
  ) {
    const parts = path.split("/").filter(Boolean);
    const orderId = parts[2];
    const status = String(body.status || "PENDING") as DemoOrder["status"];

    state.orders = state.orders.map((order) =>
      order.id === orderId
        ? {
            ...order,
            status,
            updatedAt: nowIso(),
          }
        : order,
    );

    writeState(state);

    return ok(
      config,
      state.orders.find((order) => order.id === orderId) || null,
    );
  }

  if (method === "GET" && path === "/admin/products") {
    const products = state.products.sort((a, b) => a.sortOrder - b.sortOrder);

    return ok(config, {
      products,
      items: products,
      total: products.length,
    });
  }

  if (method === "PATCH" && path.startsWith("/admin/products/")) {
    const productId = path.split("/").filter(Boolean).at(-1);

    state.products = state.products.map((product) =>
      product.id === productId
        ? ({
            ...product,
            ...body,
            id: product.id,
          } as DemoProduct)
        : product,
    );

    writeState(state);

    return ok(
      config,
      state.products.find((product) => product.id === productId) || null,
    );
  }

  if (method === "GET" && path === "/admin/categories") {
    return ok(config, state.categories);
  }

  if (method === "GET" && path === "/admin/inventory") {
    return ok(config, state.inventory);
  }

  if (method === "GET" && path === "/admin/inventory/movements") {
    return ok(config, state.stockMovements);
  }

  if (method === "PATCH" && path.startsWith("/admin/inventory/")) {
    const inventoryId = path.split("/").filter(Boolean).at(-1);

    state.inventory = state.inventory.map((item) =>
      item.id === inventoryId
        ? {
            ...item,
            quantityOnHand: Number(body.quantityOnHand ?? item.quantityOnHand),
            quantityReserved: Number(
              body.quantityReserved ?? item.quantityReserved,
            ),
            lowStockThreshold: Number(
              body.lowStockThreshold ?? item.lowStockThreshold,
            ),
            isAvailable: Boolean(body.isAvailable ?? item.isAvailable),
          }
        : item,
    );

    writeState(state);

    return ok(
      config,
      state.inventory.find((item) => item.id === inventoryId) || null,
    );
  }

  if (method === "POST" && path === "/admin/inventory/adjust") {
    const productId = String(body.productId || "");
    const quantity = Number(body.quantity || 0);
    const type = String(body.type || "ADJUSTMENT");

    state.inventory = state.inventory.map((item) =>
      item.productId === productId
        ? {
            ...item,
            quantityOnHand:
              type === "DAMAGE" || type === "LOSS"
                ? Math.max(item.quantityOnHand - quantity, 0)
                : item.quantityOnHand + quantity,
          }
        : item,
    );

    state.stockMovements.unshift({
      id: `movement-${Date.now()}`,
      productId,
      product: {
        name:
          state.products.find((product) => product.id === productId)?.name ||
          productId,
      },
      type,
      quantity,
      note: String(body.note || "Demo stock movement."),
      createdAt: nowIso(),
    });

    writeState(state);

    return ok(config, state.inventory);
  }

  if (method === "GET" && path === "/admin/drivers") {
    return ok(config, state.drivers);
  }

  if (method === "POST" && path === "/admin/drivers/assign") {
    const orderId = String(body.orderId || "");
    const driverId = String(body.driverId || "");

    state.orders = state.orders.map((order) =>
      order.id === orderId
        ? {
            ...order,
            assignedDriverId: driverId,
            status:
              order.status === "PENDING" || order.status === "CONFIRMED"
                ? "PACKING"
                : order.status,
          }
        : order,
    );

    writeState(state);

    return ok(
      config,
      state.orders.find((order) => order.id === orderId) || null,
    );
  }

  if (method === "GET" && path === "/admin/customers") {
    return ok(config, state.customers);
  }

  if (method === "GET" && path === "/admin/payments") {
    return ok(
      config,
      state.orders.filter((order) => order.paymentStatus === "UNPAID"),
    );
  }

  if (
    method === "POST" &&
    path.startsWith("/admin/payments/orders/") &&
    path.endsWith("/confirm")
  ) {
    const parts = path.split("/").filter(Boolean);
    const orderId = parts[3];

    state.orders = state.orders.map((order) =>
      order.id === orderId
        ? {
            ...order,
            paymentStatus: "PAID",
            updatedAt: nowIso(),
          }
        : order,
    );

    writeState(state);

    return ok(
      config,
      state.orders.find((order) => order.id === orderId) || null,
    );
  }

  if (method === "GET" && path === "/admin/settings") {
    return ok(config, state.settings);
  }

  if (method === "PATCH" && path === "/admin/settings") {
    state.settings = {
      ...state.settings,
      ...body,
    } as DemoState["settings"];

    writeState(state);

    return ok(config, state.settings);
  }

  if (method === "GET" && path === "/driver/deliveries") {
    return ok(
      config,
      state.orders.filter(
        (order) =>
          order.fulfillmentType === "DELIVERY" &&
          order.assignedDriverId === "driver-001",
      ),
    );
  }

  if (method === "PATCH" && path.startsWith("/driver/deliveries/")) {
    const deliveryId = path.split("/").filter(Boolean).at(-1);
    const status = String(
      body.status || "OUT_FOR_DELIVERY",
    ) as DemoOrder["status"];

    state.orders = state.orders.map((order) =>
      order.id === deliveryId
        ? {
            ...order,
            status,
            updatedAt: nowIso(),
          }
        : order,
    );

    writeState(state);

    return ok(
      config,
      state.orders.find((order) => order.id === deliveryId) || null,
    );
  }

  console.warn(`[DEMO API] Unhandled route: ${method} ${path}`);

  return ok(config, Array.isArray(body) ? [] : {});
};
