/**
 * useCMSContent Composable
 * 
 * Generic composable for fetching any content from the CMS API.
 * Provides caching, loading states, and error handling for any endpoint.
 */

import { ref, watch, onMounted, type Ref } from 'vue'
import { api } from '@/api/client'
import { cache, CacheManager } from '@/utils/cache'
import { apiConfig } from '@/config/api'
import type { UseCMSContentReturn } from '@/types/cms'

export interface UseCMSContentOptions<T> {
  endpoint: string
  params?: Record<string, unknown>
  immediate?: boolean
  cacheTTL?: number
  onError?: (error: Error) => void
  onSuccess?: (data: T) => void
  fallbackData?: T
}

/**
 * Generic composable for fetching content from CMS
 */
export function useCMSContent<T>(
  options: UseCMSContentOptions<T>
): UseCMSContentReturn<T> {
  const {
    endpoint,
    params = {},
    immediate = true,
    cacheTTL,
    onError,
    onSuccess,
    fallbackData,
  } = options

  // State
  const data = ref<T | null>(null)
  const loading = ref(false)
  const error = ref<string | null>(null)

  /**
   * Fetch data from API
   */
  const fetchData = async (): Promise<void> => {
    loading.value = true
    error.value = null

    // Generate cache key
    const cacheKey = CacheManager.generateKey(endpoint, params)

    // Check cache first
    const cached = cache.get<T>(cacheKey)
    if (cached) {
      data.value = cached
      loading.value = false
      if (onSuccess) onSuccess(cached)
      return
    }

    try {
      // Fetch from API
      const response = await api.get<T>(endpoint, { params })
      
      data.value = response
      
      // Cache the response with custom TTL if provided
      cache.set(cacheKey, response, cacheTTL)
      
      // Call success callback
      if (onSuccess) onSuccess(response)
      
      if (apiConfig.debug) {
        console.log(`[useCMSContent] Fetched data from ${endpoint}`, response)
      }
    } catch (err: unknown) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to fetch content'
      error.value = errorMessage
      console.error(`[useCMSContent] Error fetching ${endpoint}:`, err)
      
      // Use fallback data if provided
      if (fallbackData) {
        data.value = fallbackData
        error.value = null
        console.warn(`[useCMSContent] Using fallback data for ${endpoint}`)
      }
      
      // Call error callback
      if (onError) onError(err instanceof Error ? err : new Error(errorMessage))
    } finally {
      loading.value = false
    }
  }

  /**
   * Refetch data (bypass cache)
   */
  const refetch = async (): Promise<void> => {
    const cacheKey = CacheManager.generateKey(endpoint, params)
    cache.remove(cacheKey)
    await fetchData()
  }

  /**
   * Clear cache for this endpoint
   */
  const clearCache = (): void => {
    const cacheKey = CacheManager.generateKey(endpoint, params)
    cache.remove(cacheKey)
  }

  // Watch params for changes and refetch
  watch(
    () => params,
    () => {
      if (!loading.value) {
        fetchData()
      }
    },
    { deep: true }
  )

  // Fetch immediately on mount if enabled
  if (immediate) {
    onMounted(() => {
      fetchData()
    })
  }

  return {
    data: data as Ref<T | null>,
    loading,
    error,
    refetch,
    clearCache,
  }
}

