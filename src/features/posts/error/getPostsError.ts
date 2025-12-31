import { AxiosError } from "axios";
import type { AppError } from "../../../types/errorTypes";

export function getPostsError(error: unknown): AppError {
  if (error instanceof AxiosError) {
    const status = error.response?.status;
    if (status === 404)
      return { type: "not_found", message: "The Page Not Found", status };
  }

  throw error;
}
