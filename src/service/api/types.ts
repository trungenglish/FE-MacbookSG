/** Shared contracts used by the archived Vite client while features are ported to Next.js. */
export interface ApiResponse<TData = unknown> {
  EC: number;
  EM?: string;
  data: TData;
}

export interface AuthUser {
  _id?: string;
  name: string;
  phone: string;
  email?: string;
  city?: string;
}

export interface AuthPayload {
  access_token: string;
  refresh_token?: string;
  user?: Partial<AuthUser>;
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

export interface OrderItem {
  productId: string;
  quantity: number;
  [key: string]: unknown;
}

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
