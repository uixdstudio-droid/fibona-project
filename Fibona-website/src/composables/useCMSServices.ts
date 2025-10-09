/**
 * useCMSServices Composable
 *
 * Vue 3 composable for fetching and managing services from the CMS API.
 * Includes caching, error handling, and fallback to static content.
 */

import { ref, computed } from 'vue'
import { api } from '@/api/client'
import { cache, CacheManager } from '@/utils/cache'
import { endpoints } from '@/config/api'
import { apiConfig } from '@/config/api'
import type { Service, ServiceQueryParams, UseCMSServicesReturn } from '@/types/cms'
import { useI18n } from 'vue-i18n'

export function useCMSServices(): UseCMSServicesReturn {
  const { locale } = useI18n()

  // State
  const services = ref<Service[]>([])
  const loading = ref(false)
  const error = ref<string | null>(null)

  // Computed
  const hasServices = computed(() => services.value.length > 0)
  const isEmpty = computed(() => !loading.value && services.value.length === 0)

  /**
   * Fetch services from API with caching
   */
  const fetchServices = async (params: ServiceQueryParams = {}): Promise<void> => {
    loading.value = true
    error.value = null

    // Default to current locale if not specified
    const queryParams = {
      locale: params.locale || locale.value,
      status: 'published',
      limit: params.limit || apiConfig.defaultLimit,
      offset: params.offset || apiConfig.defaultOffset,
    }

    // Generate cache key
    const cacheKey = CacheManager.generateKey(endpoints.services, queryParams)

    // Check cache first
    const cached = cache.get<Service[]>(cacheKey)
    if (cached) {
      console.log('[useCMSServices] Using cached data:', cached.length, 'services')
      services.value = cached
      loading.value = false
      return
    }

    try {
      // Fetch from API
      const data = await api.get<Service[]>(endpoints.services, {
        params: queryParams,
      })

      services.value = data
      console.log('[useCMSServices] Fetched fresh data from API:', data.length, 'services')

      // Cache the response
      cache.set(cacheKey, data)
    } catch (err: unknown) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to fetch services'
      error.value = errorMessage
      console.error('[useCMSServices] Error fetching services:', err)

      // No fallback - services must come from CMS only
      console.error('[useCMSServices] No fallback enabled - services must be created in admin panel')
      services.value = [] // Ensure empty array when API fails
    } finally {
      loading.value = false
    }
  }

  /**
   * Fetch a single service by slug
   */
  const fetchServiceBySlug = async (slug: string): Promise<Service | null> => {
    loading.value = true
    error.value = null

    // Generate cache key
    const cacheKey = CacheManager.generateKey(endpoints.serviceBySlug(slug))

    // Check cache first
    const cached = cache.get<Service>(cacheKey)
    if (cached) {
      loading.value = false
      return cached
    }

    try {
      // Fetch from API
      const data = await api.get<Service>(endpoints.serviceBySlug(slug))

      // Cache the response
      cache.set(cacheKey, data)

      loading.value = false
      return data
    } catch (err: unknown) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to fetch service'
      error.value = errorMessage
      console.error('[useCMSServices] Error fetching service:', err)
      loading.value = false
      return null
    }
  }

  /**
   * Clear cache
   */
  const clearCache = (): void => {
    console.log('[useCMSServices] Clearing cache...')
    cache.clear()
    console.log('[useCMSServices] Cache cleared successfully')
  }

  return {
    // State
    services,
    loading,
    error,

    // Methods
    fetchServices,
    fetchServiceBySlug,
    clearCache,

    // Computed (for convenience)
    hasServices,
    isEmpty,
  }
}

// Export type for external use
export type { UseCMSServicesReturn }

