export type DemoRole = "CUSTOMER" | "ADMIN" | "SUPER_ADMIN" | "DRIVER";

export type DemoUser = {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  phone: string;
  role: DemoRole;
  status: "ACTIVE";
  createdAt: string;
  updatedAt: string;
};

function nowIso() {
  return new Date().toISOString();
}

export const demoCredentials = {
  customer: {
    email: "customer@test.com",
    password: "password",
  },
  admin: {
    email: "admin@leavesandstuff.co.za",
    password: "password",
  },
  driver: {
    email: "driver@test.com",
    password: "password",
  },
};

export function getDemoUserByEmail(emailValue: string): DemoUser {
  const email = emailValue.toLowerCase().trim();
  const timestamp = nowIso();

  if (email.includes("admin")) {
    return {
      id: "demo-admin-user",
      email,
      firstName: "Store",
      lastName: "Admin",
      phone: "+27821234567",
      role: "SUPER_ADMIN",
      status: "ACTIVE",
      createdAt: timestamp,
      updatedAt: timestamp,
    };
  }

  if (email.includes("driver")) {
    return {
      id: "demo-driver-user",
      email,
      firstName: "Delivery",
      lastName: "Driver",
      phone: "+27831234567",
      role: "DRIVER",
      status: "ACTIVE",
      createdAt: timestamp,
      updatedAt: timestamp,
    };
  }

  return {
    id: "demo-customer-user",
    email,
    firstName: "Demo",
    lastName: "Customer",
    phone: "+27821234567",
    role: "CUSTOMER",
    status: "ACTIVE",
    createdAt: timestamp,
    updatedAt: timestamp,
  };
}

export function createDemoAuthResponse(email: string) {
  const user = getDemoUserByEmail(email);
  const tokenRole = user.role.toLowerCase().replace("_", "-");

  return {
    user,
    accessToken: `demo-${tokenRole}-access-token`,
    refreshToken: `demo-${tokenRole}-refresh-token`,
  };
}
