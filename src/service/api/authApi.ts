import axios from "../axiosCustomize";
import type { LoginResponse, RegisterResponse } from "./types";

export const loginAPI = async (phone: string, password: string) => {
  return axios.post<LoginResponse, LoginResponse>("/api/v1/user/login", {
    phone,
    password,
  });
};

export const registerAPI = async (name: string, phone: string, password: string) => {
  return axios.post<RegisterResponse, RegisterResponse>("/api/v1/user/register", {
    name,
    phone,
    password,
  });
};
