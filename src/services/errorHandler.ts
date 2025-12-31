import { AxiosError } from "axios";
import type { AppError } from "../types/errorTypes";

export function errorHandler(error: unknown): AppError {
  if (error instanceof AxiosError) {
    // CANCELED ERROR
    if (error.code === "ERR_CANCELED")
      return { type: "canceled", message: "canceld error" };

    // NETWORK ERROR
    if (error.code === "ERR_NETWORK") {
      return { type: "network", message: "network connection faileds" };
    }

    // UNKNOWN ERROR
    if (!error.response) {
      return { type: "unknown", message: "unknown error" };
    }

    const status = error.response.status;
    switch (status) {
      case 404:
        return { type: "not_found", message: "Resource not found", status };
      case 400:
      case 422:
        return {
          type: "validation",
          message:
            error.message ||
            error.response.data?.message ||
            "Validation failed",
        };
      default:
        if (status >= 500) {
          return { type: "server", message: "Server error", status };
        }
        return { type: "unknown", message: "Unknown error", status };
    }
  }

  if (error instanceof Error) {
    return { type: "unknown", message: error.message };
  }
  return { type: "unknown", message: "Something went wrong" };
}
