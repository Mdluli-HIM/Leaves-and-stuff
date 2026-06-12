export type AdminStore = {
  id: string;
  name: string;
  slug: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  province: string;
  isActive: boolean;
  latitude: number | null;
  longitude: number | null;
  pickupEnabled: boolean;
  deliveryEnabled: boolean;
  deliveryRadiusKm: number;
  deliveryFeeCents: number;
  freeDeliveryThresholdCents: number;
  minimumDeliveryOrderCents: number;
  createdAt: string;
  updatedAt: string;
};

export type AdminStoreSettingsResponse = {
  success: boolean;
  message: string;
  data:
    | {
        store: AdminStore;
      }
    | AdminStore;
};

export type UpdateAdminStoreSettingsInput = {
  name: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  province: string;
  latitude?: number | null;
  longitude?: number | null;
  pickupEnabled: boolean;
  deliveryEnabled: boolean;
  deliveryRadiusKm: number;
  deliveryFeeCents: number;
  freeDeliveryThresholdCents: number;
  minimumDeliveryOrderCents: number;
};
