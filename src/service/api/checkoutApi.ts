import axios from "../axiosCustomize.js";
import type { ApiResponse } from "./types";

export interface City {
  code: string;
  name: string;
  [key: string]: unknown;
}

export interface District {
  code: string;
  name: string;
  [key: string]: unknown;
}

export const getCity = async () => {
  const URL_BACKEND = "/api/v1/user/city";
  return axios.get<ApiResponse<City[]>, ApiResponse<City[]>>(URL_BACKEND);
};

export const getDistrict = async (cityCode: string) => {
  const URL_BACKEND = `/api/v1/user/district?cityCode=${encodeURIComponent(cityCode)}`;
  return axios.get<ApiResponse<District[]>, ApiResponse<District[]>>(URL_BACKEND);
};
