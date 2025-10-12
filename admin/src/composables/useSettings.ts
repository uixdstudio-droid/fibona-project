import { ref, type Ref } from 'vue'
import axiosInstance from '../lib/axios'
import type { SiteSettings, SiteSettingsUpdate } from '../types/api'
import axios from 'axios'
import MOCK_SITE_SETTINGS from '../mocks/siteSettings'

export function useSettings() {
  const data: Ref<SiteSettings | null> = ref(null)
  const loading = ref(false)
  const error: Ref<string | null> = ref(null)

  const loadFallbackSettings = () => {
    data.value = { ...MOCK_SITE_SETTINGS, updated_at: new Date().toISOString() }
    return data.value
  }

  const fetchSettings = async () => {
    loading.value = true
    error.value = null
    try {
      const response = await axiosInstance.get<SiteSettings>('/v1/admin/settings')
      data.value = response.data
      return response.data
    } catch (err: unknown) {
      const message = axios.isAxiosError(err)
        ? err.response?.data?.error?.message || err.message
        : err instanceof Error
          ? err.message
          : 'Failed to fetch settings'

      error.value = message
      if (axios.isAxiosError(err)) {
        console.warn('[Settings] Failed to fetch settings', {
          status: err.response?.status,
          message: err.message,
        })

        if (err.response?.status === 404 || err.code === 'ERR_NETWORK') {
          return loadFallbackSettings()
        }
      } else {
        console.warn('[Settings] Failed to fetch settings', err)
      }

      return loadFallbackSettings()
    } finally {
      loading.value = false
    }
  }

  const updateSettings = async (payload: SiteSettingsUpdate) => {
    loading.value = true
    error.value = null
    try {
      const response = await axiosInstance.put<SiteSettings>('/v1/admin/settings', payload)
      data.value = response.data
      return response.data
    } catch (err: unknown) {
      const message = axios.isAxiosError(err)
        ? err.response?.data?.error?.message || err.message
        : err instanceof Error
          ? err.message
          : 'Failed to update settings'

      error.value = message
      if (axios.isAxiosError(err)) {
        console.warn('[Settings] Failed to update settings', {
          status: err.response?.status,
          message: err.message,
        })
      } else {
        console.warn('[Settings] Failed to update settings', err)
      }

      throw err
    } finally {
      loading.value = false
    }
  }

  return {
    data,
    loading,
    error,
    fetchSettings,
    updateSettings,
  }
}
