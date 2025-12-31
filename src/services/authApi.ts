import axios, { AxiosError } from "axios";
import { api } from "./api";
import { errorHandler } from "./errorHandler";
import type { AppError } from "../types/errorTypes";

export const authApi = axios.create({
  ...api.defaults,
});

authApi.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

authApi.interceptors.response.use(
  (response) => response,
  (error: unknown) => {
    if (error instanceof AxiosError) {
      if (error.response?.status === 401) {
        throw {
          type: "unauthorized",
          message: "your not authorized",
        } as AppError;
      } else if (error.response?.status === 403) {
        throw { type: "forbeden", message: "permision denied" } as AppError;
      }
    }
    throw errorHandler(error);
  }
);
