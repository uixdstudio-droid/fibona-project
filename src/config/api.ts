/**
 * API Configuration
 *
 * Centralized configuration for CMS API endpoints and cache settings.
 * Environment variables are loaded from import.meta.env (Vite).
 */

export const apiConfig = {
  // Backend API base URL
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8000/api/v1',

  // Cache TTL in milliseconds
  // Development: 30 seconds, Production: 5 minutes
  cacheTTL: Number(import.meta.env.VITE_CACHE_TTL) || (import.meta.env.DEV ? 30000 : 300000),

  // Debug mode
  debug: import.meta.env.VITE_DEBUG === 'true' || import.meta.env.DEV,

  // Disable fallback to static content - force CMS-only
  enableStaticFallback: false,

  // Default pagination
  defaultLimit: 10,
  defaultOffset: 0,

  // Request timeout (ms)
  timeout: 10000,
}

/**
 * API Endpoints
 */
export const endpoints = {
  // Public endpoints
  services: '/services',
  serviceBySlug: (slug: string) => `/services/${slug}`,
  useCases: (project: string, event: string) => `/use-cases/${project}/${event}`,
  assets: (id: number) => `/assets/${id}`,
  search: '/search',

  // Auth endpoints (for future admin features)
  auth: {
    login: '/auth/login',
    refresh: '/auth/refresh',
    me: '/auth/me',
  },
}

/**
 * Environment-specific configuration
 */
export const envConfig = {
  isDevelopment: import.meta.env.DEV,
  isProduction: import.meta.env.PROD,
  mode: import.meta.env.MODE,
}

// Log configuration in debug mode
if (apiConfig.debug) {
  console.log('[API Config]', {
    baseURL: apiConfig.baseURL,
    cacheTTL: `${apiConfig.cacheTTL}ms`,
    debug: apiConfig.debug,
    enableStaticFallback: apiConfig.enableStaticFallback,
    environment: envConfig.mode,
  })
}

