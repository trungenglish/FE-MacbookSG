import axios from "../axiosCustomize.js";
import type { ApiResponse, Product } from "./types";

export const getProductByCategory = async (categoryId: string) => {
  const URL_API = `/api/v1/user/productByCate/${categoryId}`;
  return axios.get<ApiResponse<Product[]>, ApiResponse<Product[]>>(URL_API);
};

export const getProductById = async (id: string) => {
  const URL_API = `/api/v1/user/productById/${id}`;
  return axios.get<ApiResponse<Product>, ApiResponse<Product>>(URL_API);
};

export const filterIncrease = async (categoryId: string) => {
  const URL_API = `/api/v1/user/filterIncrease/${categoryId}`;
  return axios.get<ApiResponse<Product[]>, ApiResponse<Product[]>>(URL_API);
};

export const filterDecrease = async (categoryId: string) => {
  const URL_API = `/api/v1/user/filterDecrease/${categoryId}`;
  return axios.get<ApiResponse<Product[]>, ApiResponse<Product[]>>(URL_API);
};
