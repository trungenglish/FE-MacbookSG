import axios from "axios";

const instance = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
});

instance.interceptors.request.use((config) => {
  if (typeof window !== "undefined") {
    const accessToken = window.localStorage.getItem("access_token");
    if (accessToken) {
      config.headers.Authorization = `Bearer ${accessToken}`;
    }
  }
  return config;
});

// Do not guess a refresh-token endpoint. Add refresh handling only after
// confirming the exact backend contract and token response format.
instance.interceptors.response.use(
  (response) => response.data,
  (error: unknown) => Promise.reject(error),
);

export default instance;
