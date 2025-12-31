import axios from "axios";
import type { AppError } from "../../types/errorTypes";

export function centralErrorHandler(error: unknown): AppError {
  if (axios.isAxiosError(error)) {
    // Canceled Error
    if (error.code === "ERR_CANCELED")
      return { type: "canceled", message: "canceled requests" };
    // Network Error
    if (error.code === "ERR_NETWORK")
      return { type: "network", message: "network not connections" };

    const status = error.response?.status;

    if (status) {
      // UnAuthorized Error
      if (status === 401)
        return { type: "unauthorized", message: "unauthorized", status };

      // Server Error
      if (status >= 500)
        return { type: "server", message: "server errors", status };

      // other axios errors
      return {
        type: "unknown",
        message: "Unknown Axios error",
        details: error,
      };
    }
  }
  // other errors
  if (error instanceof Error)
    return { type: "unknown", message: error.message, details: error };

  return { type: "unknown", message: "somthing error", details: error };
}
