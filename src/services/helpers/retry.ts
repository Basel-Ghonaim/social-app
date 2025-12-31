import { AxiosError, type AxiosInstance, type AxiosRequestConfig } from "axios";

export async function retryHelper(
  api: AxiosInstance,
  error: AxiosError,
  config: AxiosRequestConfig & {
    __retryCount?: number;
  },
  maxCountRetry: number = 3
) {
  config.__retryCount = config.__retryCount || 0;

  const [isNetworkError, isServerError] = [
    !error.response,
    error.response ? error.response?.status >= 500 : false,
  ];

  if (
    (isNetworkError || isServerError) &&
    config.__retryCount < maxCountRetry
  ) {
    ++config.__retryCount;
    await new Promise((res) => setTimeout(res, 1500));

    return await api(config);
  }
  throw error;
}
