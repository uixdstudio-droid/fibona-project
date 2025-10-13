/**
 * In-Memory Cache with TTL Support
 *
 * Simple cache implementation for API responses with time-to-live (TTL).
 * Also supports localStorage fallback for offline support.
 */

import type { CacheEntry } from '@/types/cms'
import { apiConfig } from '@/config/api'

class CacheManager {
  private memoryCache: Map<string, CacheEntry<unknown>> = new Map()
  private readonly prefix = 'fibona_cms_'

  /**
   * Get value from cache
   */
  get<T>(key: string): T | null {
    // Check memory cache first
    const memoryEntry = this.memoryCache.get(key)
    if (memoryEntry && this.isValid(memoryEntry)) {
      if (apiConfig.debug) {
        console.log(`[Cache HIT - Memory] ${key}`)
      }
      return memoryEntry.data as T
    }

    // Check localStorage fallback
    try {
      const storageKey = this.prefix + key
      const stored = localStorage.getItem(storageKey)
      if (stored) {
        const entry: CacheEntry<T> = JSON.parse(stored)
        if (this.isValid(entry)) {
          // Restore to memory cache
          this.memoryCache.set(key, entry)
          if (apiConfig.debug) {
            console.log(`[Cache HIT - Storage] ${key}`)
          }
          return entry.data
        } else {
          // Remove expired entry
          localStorage.removeItem(storageKey)
        }
      }
    } catch (error) {
      console.error('[Cache] Error reading from localStorage:', error)
    }

    if (apiConfig.debug) {
      console.log(`[Cache MISS] ${key}`)
    }
    return null
  }

  /**
   * Set value in cache
   */
  set<T>(key: string, data: T, ttl?: number): void {
    const entry: CacheEntry<T> = {
      data,
      timestamp: Date.now(),
      ttl: ttl || apiConfig.cacheTTL,
    }

    // Store in memory
    this.memoryCache.set(key, entry)

    // Store in localStorage as fallback
    try {
      const storageKey = this.prefix + key
      localStorage.setItem(storageKey, JSON.stringify(entry))
      if (apiConfig.debug) {
        console.log(`[Cache SET] ${key} (TTL: ${entry.ttl}ms)`)
      }
    } catch (error) {
      console.error('[Cache] Error writing to localStorage:', error)
    }
  }

  /**
   * Remove value from cache
   */
  remove(key: string): void {
    this.memoryCache.delete(key)
    try {
      localStorage.removeItem(this.prefix + key)
      if (apiConfig.debug) {
        console.log(`[Cache REMOVE] ${key}`)
      }
    } catch (error) {
      console.error('[Cache] Error removing from localStorage:', error)
    }
  }

  /**
   * Clear all cache entries
   */
  clear(): void {
    this.memoryCache.clear()
    try {
      // Clear all items with our prefix
      const keys = Object.keys(localStorage)
      keys.forEach(key => {
        if (key.startsWith(this.prefix)) {
          localStorage.removeItem(key)
        }
      })
      if (apiConfig.debug) {
        console.log('[Cache] Cleared all entries')
      }
    } catch (error) {
      console.error('[Cache] Error clearing localStorage:', error)
    }
  }

  /**
   * Clear cache entries matching a pattern
   */
  clearPattern(pattern: string): void {
    const regex = new RegExp(pattern)

    // Clear from memory cache
    Array.from(this.memoryCache.keys()).forEach(key => {
      if (regex.test(key)) {
        this.memoryCache.delete(key)
        if (apiConfig.debug) {
          console.log(`[Cache REMOVE Pattern] ${key}`)
        }
      }
    })

    // Clear from localStorage
    try {
      const keys = Object.keys(localStorage)
      keys.forEach(key => {
        if (key.startsWith(this.prefix) && regex.test(key.slice(this.prefix.length))) {
          localStorage.removeItem(key)
        }
      })
    } catch (error) {
      console.error('[Cache] Error clearing pattern from localStorage:', error)
    }
  }

  /**
   * Check if cache entry is still valid
   */
  private isValid<T>(entry: CacheEntry<T>): boolean {
    const age = Date.now() - entry.timestamp
    return age < entry.ttl
  }

  /**
   * Get cache statistics
   */
  getStats() {
    return {
      memorySize: this.memoryCache.size,
      keys: Array.from(this.memoryCache.keys()),
    }
  }

  /**
   * Generate cache key from parameters
   */
  static generateKey(endpoint: string, params?: Record<string, unknown>): string {
    if (!params) return endpoint
    const sortedParams = Object.keys(params)
      .sort()
      .map(key => `${key}=${JSON.stringify(params[key])}`)
      .join('&')
    return `${endpoint}?${sortedParams}`
  }
}

// Singleton instance
export const cache = new CacheManager()

// Export class for testing
export { CacheManager }

// Global cache control for debugging (accessible in browser console)
if (typeof window !== 'undefined' && apiConfig.debug) {
  (window as unknown as Record<string, unknown>).FibonaCache = {
    clear: () => cache.clear(),
    clearServices: () => cache.clearPattern('/services'),
    clearUseCases: () => cache.clearPattern('/use-cases'),
    stats: () => cache.getStats(),
  }
  console.log('🔧 [Debug] FibonaCache available in console. Try: FibonaCache.clear()')
}

