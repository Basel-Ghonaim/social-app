import axios, {
  AxiosError,
  type AxiosInstance,
  type AxiosRequestConfig,
} from "axios";
import { retryHelper } from "./helpers/retry";

export const api: AxiosInstance = axios.create({
  baseURL: "https://tarmeezacademy.com/api/v1",
  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    try {
      return await retryHelper(
        api,
        error,
        error.config as AxiosRequestConfig,
        2
      );
    } catch (error: unknown) {
      if (axios.isAxiosError(error)) {
        throw error;
      }
    }
  }
);
