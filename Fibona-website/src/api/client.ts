/**
 * CMS API Client
 * 
 * Axios-based HTTP client for communicating with the Fibona CMS backend.
 * Includes error handling, request/response interceptors, and timeout configuration.
 */

import axios, { type AxiosInstance, type AxiosError, type AxiosRequestConfig } from 'axios'
import { apiConfig } from '@/config/api'
import type { ApiError } from '@/types/cms'

/**
 * Create axios instance with default configuration
 */
export const apiClient: AxiosInstance = axios.create({
  baseURL: apiConfig.baseURL,
  timeout: apiConfig.timeout,
  headers: {
    'Content-Type': 'application/json',
  },
})

/**
 * Request interceptor
 */
apiClient.interceptors.request.use(
  (config) => {
    if (apiConfig.debug) {
      console.log(`[API Request] ${config.method?.toUpperCase()} ${config.url}`, {
        params: config.params,
        data: config.data,
      })
    }
    return config
  },
  (error) => {
    console.error('[API Request Error]', error)
    return Promise.reject(error)
  }
)

/**
 * Response interceptor
 */
apiClient.interceptors.response.use(
  (response) => {
    if (apiConfig.debug) {
      console.log(`[API Response] ${response.config.method?.toUpperCase()} ${response.config.url}`, {
        status: response.status,
        data: response.data,
      })
    }
    return response
  },
  (error: AxiosError<ApiError>) => {
    // Handle error responses
    if (apiConfig.debug) {
      console.error('[API Response Error]', {
        url: error.config?.url,
        status: error.response?.status,
        message: error.message,
        data: error.response?.data,
      })
    }

    // Format error for consistent handling
    const formattedError = {
      message: error.response?.data?.error?.message || error.message || 'Network error',
      code: error.response?.status || 0,
      details: error.response?.data?.error?.details,
      originalError: error,
    }

    return Promise.reject(formattedError)
  }
)

/**
 * API request wrapper with better typing
 */
export async function apiRequest<T>(
  config: AxiosRequestConfig
): Promise<T> {
  try {
    const response = await apiClient.request<T>(config)
    return response.data
  } catch (error: unknown) {
    throw error
  }
}

/**
 * Convenience methods
 */
export const api = {
  get: <T>(url: string, config?: AxiosRequestConfig) =>
    apiRequest<T>({ ...config, method: 'GET', url }),
  
  post: <T>(url: string, data?: unknown, config?: AxiosRequestConfig) =>
    apiRequest<T>({ ...config, method: 'POST', url, data }),
  
  put: <T>(url: string, data?: unknown, config?: AxiosRequestConfig) =>
    apiRequest<T>({ ...config, method: 'PUT', url, data }),
  
  delete: <T>(url: string, config?: AxiosRequestConfig) =>
    apiRequest<T>({ ...config, method: 'DELETE', url }),
}

export default apiClient

