import { api } from "../../../services/api";
import type { PostsResponse } from "../../../types/postsTypes";
import { AxiosError } from "axios";

export async function fetchPosts(
  page: number = 1,
  signal?: AbortSignal
): Promise<PostsResponse> {
  const params = {
    page,
  };

  try {
    const res = await api.get("posts", { params, signal });
    return res.data;
  } catch (error: unknown) {
    throw error as AxiosError;
  }
}
