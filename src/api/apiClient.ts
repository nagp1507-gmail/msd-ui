import type { AxiosRequestConfig } from 'axios';
import { axiosInstance } from './axios';

/**
 * Thin, typed wrapper around the axios instance.
 * Feature services should depend on this, not on axios directly,
 * so swapping HTTP libraries later never touches feature code.
 */
export const apiClient = {
  get: async <TResponse>(url: string, config?: AxiosRequestConfig): Promise<TResponse> => {
    const response = await axiosInstance.get<TResponse>(url, config);
    return response.data;
  },

  post: async <TResponse, TBody = unknown>(
    url: string,
    body?: TBody,
    config?: AxiosRequestConfig,
  ): Promise<TResponse> => {
    const response = await axiosInstance.post<TResponse>(url, body, config);
    return response.data;
  },

  put: async <TResponse, TBody = unknown>(
    url: string,
    body?: TBody,
    config?: AxiosRequestConfig,
  ): Promise<TResponse> => {
    const response = await axiosInstance.put<TResponse>(url, body, config);
    return response.data;
  },

  delete: async <TResponse>(url: string, config?: AxiosRequestConfig): Promise<TResponse> => {
    const response = await axiosInstance.delete<TResponse>(url, config);
    return response.data;
  },
};
