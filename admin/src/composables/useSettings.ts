import { ref, type Ref } from 'vue'
import axios from '../lib/axios'
import type { SiteSettings, SiteSettingsUpdate } from '../types/api'

export function useSettings() {
  const data: Ref<SiteSettings | null> = ref(null)
  const loading = ref(false)
  const error: Ref<string | null> = ref(null)

  const fetchSettings = async () => {
    loading.value = true
    error.value = null
    try {
      const response = await axios.get<SiteSettings>('/v1/admin/settings')
      data.value = response.data
    } catch (err: unknown) {
      console.error('Error fetching settings:', err)
      error.value = err instanceof Error ? err.message : 'Failed to fetch settings'
      throw err
    } finally {
      loading.value = false
    }
  }

  const updateSettings = async (payload: SiteSettingsUpdate) => {
    loading.value = true
    error.value = null
    try {
      const response = await axios.put<SiteSettings>('/v1/admin/settings', payload)
      data.value = response.data
      return response.data
    } catch (err: unknown) {
      console.error('Error updating settings:', err)
      error.value = err instanceof Error ? err.message : 'Failed to update settings'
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

