export type AccountUser = {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  phone: string | null;
  role: string;
  status: string;
  createdAt: string;
  updatedAt: string;
};

export type CustomerProfile = {
  id: string;
  userId: string;
  displayName: string | null;
  defaultPhone: string | null;
  marketingOptIn: boolean;
  preferredContactMethod: string;
  createdAt: string;
  updatedAt: string;
};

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
  postalCode: string;
  latitude: number | null;
  longitude: number | null;
  instructions: string | null;
  isDefault: boolean;
  createdAt: string;
  updatedAt: string;
};

export type AccountProfileResponse = {
  success: boolean;
  message: string;
  data: {
    user: AccountUser;
    profile: CustomerProfile | null;
  };
};

export type AccountAddressesResponse = {
  success: boolean;
  message: string;
  data: {
    addresses: CustomerAddress[];
  };
};

export type UpdateProfileInput = {
  displayName: string;
  defaultPhone: string;
  marketingOptIn: boolean;
  preferredContactMethod: string;
};

export type CreateAddressInput = {
  label: string;
  recipientName: string;
  phone: string;
  line1: string;
  line2?: string;
  city: string;
  province: string;
  postalCode: string;
  latitude?: number | null;
  longitude?: number | null;
  instructions?: string;
  isDefault: boolean;
};

export type AccountProfile = {
  user: AccountUser;
  profile: CustomerProfile | null;
};

export type UpdateAccountProfileInput = UpdateProfileInput;
