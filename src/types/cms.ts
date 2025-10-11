/**
 * CMS API Type Definitions
 * 
 * These types mirror the backend API schemas to ensure type safety
 * when consuming content from the Fibona CMS.
 */

// Enums
export type Locale = 'en' | 'fa'
export type ContentStatus = 'draft' | 'review' | 'published'

// SEO Schema
export interface SEOData {
  title?: string
  description?: string
  canonical?: string
  og_title?: string
  og_description?: string
  og_image?: string
}

// Asset Schema
export interface Asset {
  id: number
  filename: string
  original_filename: string
  file_size: number
  mime_type: string
  asset_type: string
  width?: number
  height?: number
  alt_text?: string
  description?: string
  tags: string[]
  variants: AssetVariants
  checksum: string
  cdn_url: string
  blur_data_url?: string
  created_at: string
  updated_at: string
}

// Asset Update Schema
export interface AssetUpdate {
  alt_text?: string
  description?: string
  tags?: string[]
}

export interface AssetVariant {
  url: string
  width: number
  height: number
  size: number
}

export interface AssetVariants {
  [key: string]: AssetVariant | undefined
  '320w'?: AssetVariant
  '960w'?: AssetVariant
  '1600w'?: AssetVariant
}

// Service Schema
export interface Service {
  id: number
  slug: string
  locale: Locale
  title: string
  summary: string
  body_rich: string
  hero_asset_id?: number
  seo: SEOData
  status: ContentStatus
  publish_at?: string
  created_at: string
  updated_at: string
  hero_asset?: Asset
}

export interface ServiceListItem {
  id: number
  slug: string
  locale: Locale
  title: string
  summary: string
  hero_asset_id?: number
  status: ContentStatus
  created_at: string
}

// UseCase Schema
export interface UseCase {
  id: number
  project: string
  event: string
  slug: string
  locale: Locale
  title: string
  category: string
  metrics: string[]
  body_rich: string
  gallery: number[]
  seo: SEOData
  status: ContentStatus
  publish_at?: string
  created_at: string
  updated_at: string
}

// Search Response
export interface SearchResponse {
  services: Service[]
  use_cases: UseCase[]
  total: number
}

// API Response Wrappers
export interface ApiError {
  error: {
    code: number
    message: string
    details?: Record<string, unknown>
  }
}

export interface PaginationParams {
  limit?: number
  offset?: number
}

export interface ServiceQueryParams extends PaginationParams {
  locale?: Locale
  status?: ContentStatus
}

export interface SearchQueryParams extends PaginationParams {
  q: string
  locale?: Locale
}

// Cache Entry
export interface CacheEntry<T> {
  data: T
  timestamp: number
  ttl: number
}

// Composable Return Types
export interface UseCMSServicesReturn {
  services: Ref<Service[]>
  loading: Ref<boolean>
  error: Ref<string | null>
  fetchServices: (params?: ServiceQueryParams) => Promise<void>
  fetchServiceBySlug: (slug: string) => Promise<Service | null>
  clearCache: () => void
  hasServices: Ref<boolean>
  isEmpty: Ref<boolean>
}

export interface UseCMSContentReturn<T> {
  data: Ref<T | null>
  loading: Ref<boolean>
  error: Ref<string | null>
  refetch: () => Promise<void>
  clearCache: () => void
}

export interface UseCMSAssetsReturn {
  getAssetUrl: (asset: Asset, variant?: string) => string
  getResponsiveImageProps: (asset: Asset, alt?: string) => ResponsiveImageProps
  getBlurDataUrl: (asset: Asset) => string | undefined
  generateSrcSet: (asset: Asset) => string
  getOptimalVariant: (asset: Asset, viewportWidth: number) => string
  formatFileSize: (bytes: number) => string
  getAspectRatio: (asset: Asset) => number | null
  getAspectRatioPadding: (asset: Asset) => string
}

export interface ResponsiveImageProps {
  src: string
  srcset: string
  sizes: string
  alt: string
  blurDataUrl?: string
  width?: number
  height?: number
}

// Import ref type
import type { Ref } from 'vue'

