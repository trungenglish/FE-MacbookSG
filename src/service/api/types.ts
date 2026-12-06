/** Shared contracts used by the storefront while features are migrated. */
export interface ApiResponse<TData = unknown> {
  EC: number;
  EM?: string;
  data?: TData;
}

export interface AuthUser {
  _id?: string;
  name?: string;
  phone?: string;
  email?: string;
  city?: string;
}

/** The current legacy login endpoint returns these fields at the response root. */
export interface LoginResponse {
  EC: number;
  EM?: string;
  access_token?: string;
  refresh_token?: string;
  user?: AuthUser;
}

export interface RegisterResponse {
  EC: number;
  EM?: string;
}

export interface Product {
  _id: string;
  name?: string;
  images?: string[];
  image?: string;
  price?: number;
  priceAfterDiscount?: number;
  discount?: number;
  isActive?: boolean;
  [key: string]: unknown;
}

export interface CartItem extends Product {
  quantityCart: number;
}

export type OrderItem = Record<string, unknown>;

export interface CreateOrderPayload {
  items: OrderItem[];
  quantity: number;
  totalPrice: number;
  address: string;
  note?: string;
}

export interface Order {
  _id: string;
  status?: string;
  totalPrice?: number;
  createdAt?: string;
  items?: OrderItem[];
  [key: string]: unknown;
}
