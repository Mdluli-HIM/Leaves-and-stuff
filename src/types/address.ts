export type CustomerAddress = {
  id: string;
  userId: string;
  label: string;
  recipientName: string;
  phone: string;
  line1: string;
  line2: string | null;
  city: string;
  province: string;
  postalCode: string | null;
  latitude: number | null;
  longitude: number | null;
  instructions: string | null;
  isDefault: boolean;
  createdAt: string;
  updatedAt: string;
};

export type AddressesResponse = {
  success: boolean;
  message: string;
  data: {
    addresses: CustomerAddress[];
  };
};

export type AddressResponse = {
  success: boolean;
  message: string;
  data: {
    address: CustomerAddress;
  };
};

export type CreateAddressInput = {
  label: string;
  recipientName: string;
  phone: string;
  line1: string;
  line2?: string;
  city: string;
  province: string;
  postalCode?: string;
  latitude?: number;
  longitude?: number;
  instructions?: string;
  isDefault?: boolean;
};
