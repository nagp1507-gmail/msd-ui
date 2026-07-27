import axios, {
  type AxiosError,
  type AxiosInstance,
  type InternalAxiosRequestConfig,
} from 'axios';

const REQUEST_TIMEOUT_MS = 30_000;

const AUTH_TOKEN_STORAGE_KEY = 'swift_search_auth_token';

/**
 * Reads the auth token from storage.
 * Replace with your real auth provider (OIDC, MSAL, custom) when available.
 * The rest of the app never talks to storage directly - only this module does.
 */
function getAuthToken(): string | null {
  return localStorage.getItem(AUTH_TOKEN_STORAGE_KEY);
}

export const axiosInstance: AxiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  timeout: REQUEST_TIMEOUT_MS,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor: attach auth token & correlation id
axiosInstance.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const token = getAuthToken();
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    config.headers.set?.('X-Correlation-Id', crypto.randomUUID());
    return config;
  },
  (error: AxiosError) => Promise.reject(error),
);

export interface NormalizedApiError {
  status: number | null;
  message: string;
  isTimeout: boolean;
  isNetworkError: boolean;
}

function normalizeError(error: AxiosError): NormalizedApiError {
  if (error.code === 'ECONNABORTED') {
    return {
      status: null,
      message: 'The request timed out. Please try again.',
      isTimeout: true,
      isNetworkError: false,
    };
  }

  if (!error.response) {
    return {
      status: null,
      message: 'Unable to reach the server. Please check your connection.',
      isTimeout: false,
      isNetworkError: true,
    };
  }

  const responseData = error.response.data as { message?: string } | undefined;

  return {
    status: error.response.status,
    message: responseData?.message ?? 'An unexpected error occurred. Please try again.',
    isTimeout: false,
    isNetworkError: false,
  };
}

// Response interceptor: normalize all errors into a predictable shape
axiosInstance.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => {
    const normalized = normalizeError(error);
    // Centralized place to hook in logging / telemetry later
    return Promise.reject(normalized);
  },
);
