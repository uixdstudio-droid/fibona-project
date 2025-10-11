import { describe, it, expect, beforeEach, vi } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'
import { useSettingsStore } from '../settings'
import type { SiteSettings } from '../../types/settings'

// Mock axios
vi.mock('axios', () => ({
  default: {
    get: vi.fn(),
  },
}))

describe('useSettingsStore', () => {
  beforeEach(() => {
    // Reset Pinia state
    setActivePinia(createPinia())
    // Clear localStorage
    localStorage.clear()
    // Reset all mocks
    vi.clearAllMocks()
  })

  it('should initialize with default settings when no data is loaded', () => {
    const store = useSettingsStore()

    expect(store.settings.site_name).toBe('Fibona')
    expect(store.settings.show_newsletter_cta).toBe(true)
    expect(store.isLoaded).toBe(false)
    expect(store.hasError).toBe(false)
  })

  it('should return cached settings when available and not expired', () => {
    const mockSettings: SiteSettings = {
      site_name: 'Test Site',
      site_tagline: 'Test Tagline',
      default_locale: 'en',
      timezone: 'UTC',
      primary_color: '#ff0000',
      secondary_color: '#00ff00',
      dark_mode_default: false,
      show_newsletter_cta: false,
      show_client_logos: true,
      show_testimonials: false,
      enable_blog: true,
      enable_comments: false,
    }

    // Set up cache
    const cacheData = {
      data: mockSettings,
      timestamp: Date.now() - 1000, // 1 second ago
    }
    localStorage.setItem('fibona_settings', JSON.stringify(cacheData))

    const store = useSettingsStore()
    store.initialize()

    expect(store.settings.site_name).toBe('Test Site')
    expect(store.settings.show_newsletter_cta).toBe(false)
    expect(store.isLoaded).toBe(true)
  })

  it('should ignore expired cache', () => {
    const mockSettings: SiteSettings = {
      site_name: 'Cached Site',
      site_tagline: 'Cached Tagline',
      default_locale: 'en',
      timezone: 'UTC',
      primary_color: '#ff0000',
      secondary_color: '#00ff00',
      dark_mode_default: false,
      show_newsletter_cta: false,
      show_client_logos: true,
      show_testimonials: false,
      enable_blog: true,
      enable_comments: false,
    }

    // Set up expired cache (6 minutes ago)
    const cacheData = {
      data: mockSettings,
      timestamp: Date.now() - 6 * 60 * 1000,
    }
    localStorage.setItem('fibona_settings', JSON.stringify(cacheData))

    const store = useSettingsStore()

    // Should fall back to defaults
    expect(store.settings.site_name).toBe('Fibona')
    expect(store.isLoaded).toBe(false)
  })

  it('should handle malformed cache gracefully', () => {
    // Set up malformed cache
    localStorage.setItem('fibona_settings', 'invalid json')

    const store = useSettingsStore()

    // Should fall back to defaults
    expect(store.settings.site_name).toBe('Fibona')
    expect(store.isLoaded).toBe(false)
    expect(store.hasError).toBe(false)
  })

  it('should handle localStorage errors gracefully', () => {
    // Mock localStorage to throw error
    const originalGetItem = localStorage.getItem
    vi.spyOn(localStorage, 'getItem').mockImplementation(() => {
      throw new Error('localStorage error')
    })

    const store = useSettingsStore()

    // Should fall back to defaults
    expect(store.settings.site_name).toBe('Fibona')
    expect(store.isLoaded).toBe(false)
    expect(store.hasError).toBe(false)

    // Restore original method
    localStorage.getItem = originalGetItem
  })
})
