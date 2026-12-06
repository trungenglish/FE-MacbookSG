"use client";

import {
  createContext,
  useEffect,
  useReducer,
  useState,
  type Dispatch,
  type ReactNode,
} from "react";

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
  | { type: "HYDRATE"; payload: CartItem[] }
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
    case "HYDRATE":
      return action.payload;
    case "ADD_TO_CART": {
      const currentQuantity = state.reduce((total, item) => total + item.quantityCart, 0);
      if (currentQuantity >= CART_LIMIT) return state;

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

const readStoredCart = (): CartItem[] => {
  try {
    const savedCart = window.localStorage.getItem("cart");
    if (!savedCart) return [];
    const parsed: unknown = JSON.parse(savedCart);
    return Array.isArray(parsed) ? (parsed as CartItem[]) : [];
  } catch {
    window.localStorage.removeItem("cart");
    return [];
  }
};

export const CartContext = createContext<CartContextValue>({
  cart: [],
  dispatch: () => undefined,
});

export const CartProvider = ({ children }: CartProviderProps) => {
  const [cart, dispatch] = useReducer(cartReducer, []);
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    dispatch({ type: "HYDRATE", payload: readStoredCart() });
    setIsHydrated(true);
  }, []);

  useEffect(() => {
    if (isHydrated) {
      window.localStorage.setItem("cart", JSON.stringify(cart));
    }
  }, [cart, isHydrated]);

  return (
    <CartContext.Provider value={{ cart, dispatch }}>
      {children}
    </CartContext.Provider>
  );
};
