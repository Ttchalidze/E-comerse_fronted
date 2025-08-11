import axios from "axios";
import { getApiBaseUrl } from "./config";

export const api = axios.create({
  baseURL: getApiBaseUrl(),
  headers: {
    "Content-Type": "application/json",
  },
});

export function localySavedToken(token: string | null) {
  if (token) {
    localStorage.setItem("token", token);
  } else {
    localStorage.removeItem("token");
  }
}
api.interceptors.request.use((config) => {
  const tokenFromStorage = localStorage.getItem("token");
  if (tokenFromStorage) {
    config.headers = config.headers ?? {};
    config.headers.Authorization = `Bearer ${tokenFromStorage}`;
  }
  return config;
});
