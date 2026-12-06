import axios from "../axiosCustomize.js";
import type { ApiResponse, AuthPayload } from "./types";

export const loginAPI = async (phone: string, password: string) => {
  const URL_API = "/api/v1/user/login";
  return axios.post<ApiResponse<AuthPayload>, ApiResponse<AuthPayload>>(URL_API, { phone, password });
};

export const registerAPI = async (name: string, phone: string, password: string) => {
  const URL_API = "/api/v1/user/register";
  return axios.post<ApiResponse<unknown>, ApiResponse<unknown>>(URL_API, { name, phone, password });
};
