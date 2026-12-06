import axios from "../axiosCustomize.js";
import type { CreateOrderPayload, ApiResponse } from "./types";

export const createZaloPayment = async (
  items: CreateOrderPayload["items"],
  quantity: number,
  totalPrice: number,
  address: string,
  note = "",
) => {
  const URL_API = "/api/v1/user/payment-zaloPay";
  const payload: CreateOrderPayload = { items, quantity, totalPrice, address, note };
  return axios.post<ApiResponse<unknown>, ApiResponse<unknown>, CreateOrderPayload>(URL_API, payload);
};
