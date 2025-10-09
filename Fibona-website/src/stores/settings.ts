import { ref, computed } from 'vue'
import { defineStore } from 'pinia'
import axios from 'axios'
import type { SiteSettings } from '../types/settings'
import { DEFAULT_SETTINGS } from '../types/settings'

const CACHE_KEY = 'fibona_settings'
const CACHE_TTL = 5 * 60 * 1000 // 5 minutes

interface CachedSettings {
  data: SiteSettings
  timestamp: number
}

export const useSettingsStore = defineStore('settings', () => {
  // State
  const data = ref<SiteSettings | null>(null)
  const loading = ref(false)
  const error = ref<string | null>(null)
  const lastFetched = ref<number | null>(null)

  // Computed
  const settings = computed(() => data.value || DEFAULT_SETTINGS)
  const isLoaded = computed(() => data.value !== null)
  const hasError = computed(() => error.value !== null)

  // Cache helpers
  const getCachedSettings = (): SiteSettings | null => {
    try {
      const cached = localStorage.getItem(CACHE_KEY)
      if (cached) {
        const { data: cachedData, timestamp }: CachedSettings = JSON.parse(cached)
        if (Date.now() - timestamp < CACHE_TTL) {
          return cachedData
        }
      }
    } catch (e) {
      console.warn('Failed to read cached settings:', e)
    }
    return null
  }

  const setCachedSettings = (settings: SiteSettings) => {
    try {
      const cacheData: CachedSettings = {
        data: settings,
        timestamp: Date.now()
      }
      localStorage.setItem(CACHE_KEY, JSON.stringify(cacheData))
    } catch (e) {
      console.warn('Failed to cache settings:', e)
    }
  }

  const clearCache = () => {
    try {
      localStorage.removeItem(CACHE_KEY)
    } catch (e) {
      console.warn('Failed to clear settings cache:', e)
    }
  }

  // Actions
  const fetchSettings = async (force = false) => {
    // Return cached data if available and not forcing refresh
    if (!force && data.value) {
      return data.value
    }

    // Check cache first
    const cached = getCachedSettings()
    if (cached && !force) {
      data.value = cached
      return cached
    }

    loading.value = true
    error.value = null

    try {
      const response = await axios.get<SiteSettings>('/api/v1/settings')
      const settings = response.data

      data.value = settings
      lastFetched.value = Date.now()
      setCachedSettings(settings)

      return settings
    } catch (err) {
      console.error('Failed to fetch settings:', err)
      error.value = 'Failed to load settings'

      // Fall back to cached data if available
      const cached = getCachedSettings()
      if (cached) {
        data.value = cached
        return cached
      }

      // Fall back to defaults
      data.value = DEFAULT_SETTINGS
      return DEFAULT_SETTINGS
    } finally {
      loading.value = false
    }
  }

  const refreshSettings = () => {
    clearCache()
    return fetchSettings(true)
  }

  const resetToDefaults = () => {
    data.value = DEFAULT_SETTINGS
    clearCache()
    error.value = null
  }

  // Initialize with cached data or defaults
  const initialize = () => {
    const cached = getCachedSettings()
    if (cached) {
      data.value = cached
    } else {
      data.value = DEFAULT_SETTINGS
    }
  }

  return {
    // State
    data,
    loading,
    error,
    lastFetched,

    // Computed
    settings,
    isLoaded,
    hasError,

    // Actions
    fetchSettings,
    refreshSettings,
    resetToDefaults,
    initialize,
  }
})
