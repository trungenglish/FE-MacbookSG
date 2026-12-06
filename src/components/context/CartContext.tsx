"use client";

import { createContext, useEffect, useReducer, type Dispatch, type ReactNode } from "react";
import { notification } from "antd";

export interface CartProductDetails {
  _id: string;
  name?: string;
  images?: string[];
}

export interface CartItem {
  _id: string;
  idPro: CartProductDetails;
  quantityCart: number;
  price?: number;
  priceAfterDiscount: number;
  discount?: number;
  storage?: string;
  color?: string;
  [key: string]: unknown;
}

export type CartAction =
  | { type: "ADD_TO_CART"; payload: Omit<CartItem, "quantityCart"> | CartItem }
  | { type: "REMOVE_FROM_CART"; payload: { _id: string } }
  | { type: "DECREASE_QUANTITY"; payload: { _id: string } };

export interface CartContextValue {
  cart: CartItem[];
  dispatch: Dispatch<CartAction>;
}

const CART_LIMIT = 10;

export const cartReducer = (state: CartItem[], action: CartAction): CartItem[] => {
  switch (action.type) {
    case "ADD_TO_CART": {
      const currentQuantity = state.reduce((total, item) => total + item.quantityCart, 0);
      if (currentQuantity >= CART_LIMIT) {
        notification.error({
          message: "Giới hạn giỏ hàng",
          description: `Giỏ hàng chỉ cho phép tối đa ${CART_LIMIT} sản phẩm.`,
        });
        return state;
      }

      const existingIndex = state.findIndex((item) => item._id === action.payload._id);
      if (existingIndex >= 0) {
        return state.map((item, index) =>
          index === existingIndex
            ? { ...item, quantityCart: item.quantityCart + 1 }
            : item,
        );
      }

      return [...state, { ...action.payload, quantityCart: 1 }];
    }
    case "REMOVE_FROM_CART":
      return state.filter((item) => item._id !== action.payload._id);
    case "DECREASE_QUANTITY":
      return state
        .map((item) =>
          item._id === action.payload._id
            ? { ...item, quantityCart: item.quantityCart - 1 }
            : item,
        )
        .filter((item) => item.quantityCart > 0);
    default:
      return state;
  }
};

interface CartProviderProps {
  children: ReactNode;
}

const readInitialCart = (): CartItem[] => {
  if (typeof window === "undefined") return [];
  try {
    const savedCart = window.localStorage.getItem("cart");
    return savedCart ? (JSON.parse(savedCart) as CartItem[]) : [];
  } catch {
    window.localStorage.removeItem("cart");
    return [];
  }
};

export const CartProvider = ({ children }: CartProviderProps) => {
  const [cart, dispatch] = useReducer(cartReducer, undefined, readInitialCart);

  useEffect(() => {
    window.localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  return (
    <CartContext.Provider value={{ cart, dispatch }}>
      {children}
    </CartContext.Provider>
  );
};

export const CartContext = createContext<CartContextValue>({
  cart: [],
  dispatch: () => undefined,
});
