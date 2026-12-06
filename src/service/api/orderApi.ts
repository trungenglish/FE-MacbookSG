import axios from "../axiosCustomize.js";
import type { ApiResponse, CreateOrderPayload, Order } from "./types";

export const getOrderById = async () => {
  const URL_BACKEND = "/api/v1/user/your-order";
  return axios.get<ApiResponse<Order[]>, ApiResponse<Order[]>>(URL_BACKEND);
};

export const createOrder = async (
  items: CreateOrderPayload["items"],
  quantity: number,
  totalPrice: number,
  address: string,
  note = "",
) => {
  const URL_BACKEND = "/api/v1/user/order";
  const data: CreateOrderPayload = { items, quantity, totalPrice, address, note };
  return axios.post<ApiResponse<unknown>, ApiResponse<unknown>, CreateOrderPayload>(URL_BACKEND, data);
};
