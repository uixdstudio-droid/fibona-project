// ============================================================================
// Enums
// ============================================================================

export enum Locale {
  FA = 'fa',
  EN = 'en',
}

export enum Status {
  DRAFT = 'draft',
  REVIEW = 'review',
  PUBLISHED = 'published',
}

export enum UserRole {
  ADMIN = 'admin',
  EDITOR = 'editor',
  VIEWER = 'viewer',
}

export enum TaxonomyType {
  SERVICE_CAT = 'service-cat',
  USECASE_TAG = 'usecase-tag',
}

// ============================================================================
// Core Data Models
// ============================================================================

export interface SEO {
  title?: string
  description?: string
  canonical?: string
  og_title?: string
  og_description?: string
  og_image?: string
}

export interface User {
  id: number
  email: string
  role: UserRole
  first_name?: string
  last_name?: string
  is_active: boolean
  last_login?: string
  created_at: string
  updated_at: string
}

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
  variants: Record<string, { url: string; width?: number; height?: number }>
  checksum: string
  cdn_url: string
  blur_data_url?: string
  created_at: string
  updated_at: string
}

export interface Taxonomy {
  id: number
  type: TaxonomyType
  name: string
  slug: string
}

export interface Service {
  id: number
  slug: string
  locale: Locale
  title: string
  summary: string
  body_rich: string
  hero_asset_id?: number
  hero_asset?: Asset
  seo: SEO
  status: Status
  publish_at?: string
  created_at: string
  updated_at: string
}

export interface UseCase {
  id: number
  project: string
  event: string
  slug: string
  locale: Locale
  title: string
  summary: string
  category: string
  metrics: string[]
  body_rich: string
  gallery: number[]
  seo: SEO
  status: Status
  publish_at?: string
  created_at: string
  updated_at: string
  // Enriched field from backend
  thumbnail_url?: string
}

// ============================================================================
// Request/Response Wrappers
// ============================================================================

export interface PaginationMeta {
  page: number
  per_page: number
  total: number
  pages: number
}

export interface PaginatedResponse<T> {
  items: T[]
  total: number
  page: number
  per_page: number
  pages: number
}

export interface ApiResponse<T> {
  data: T
  message?: string
}

export interface ApiError {
  detail: string
  status_code?: number
}

export interface MessageResponse {
  message: string
}

// ============================================================================
// Create/Update Payloads
// ============================================================================

export interface ServiceCreate {
  slug: string
  locale: Locale
  title: string
  summary: string
  body_rich: string
  hero_asset_id?: number
  seo?: SEO
  // Note: status and publish_at are NOT accepted on create - they default to DRAFT
  // Use the update endpoint to change status/publish_at after creation
}

export interface ServiceUpdate {
  slug?: string
  locale?: Locale
  title?: string
  summary?: string
  body_rich?: string
  hero_asset_id?: number
  seo?: SEO
  status?: Status
  publish_at?: string
}

export interface UseCaseCreate {
  project: string
  event: string
  slug: string
  locale: Locale
  title: string
  summary: string
  category: string
  metrics?: string[]
  body_rich: string
  gallery?: number[]
  seo?: SEO
  // Note: status and publish_at are NOT accepted on create - they default to DRAFT
  // Use the update endpoint to change status/publish_at after creation
}

export interface UseCaseUpdate {
  project?: string
  event?: string
  slug?: string
  locale?: Locale
  title?: string
  summary?: string
  category?: string
  metrics?: string[]
  body_rich?: string
  gallery?: number[]
  seo?: SEO
  status?: Status
  publish_at?: string
}

export interface AssetUpdate {
  filename?: string
  alt_text?: string
  description?: string
  tags?: string[]
}

export interface UserCreate {
  email: string
  password: string
  role: UserRole
  // Note: first_name and last_name are NOT accepted on create
  // They can only be set via the update endpoint after user creation
}

export interface UserUpdate {
  email?: string
  role?: UserRole
  first_name?: string
  last_name?: string
  is_active?: boolean
}

export interface PasswordChange {
  password: string
}

export interface UserToggleStatusResponse {
  message: string
  is_active: boolean
}

export interface TaxonomyCreate {
  type: TaxonomyType
  name: string
  slug: string
}

// ============================================================================
// Query Parameters
// ============================================================================

export interface ListParams {
  page?: number
  per_page?: number
  sort?: string
}

export interface ServiceListParams extends ListParams {
  status?: Status
  locale?: Locale
}

export interface UseCaseListParams extends ListParams {
  status?: Status
  locale?: Locale
}

export interface AssetListParams extends ListParams {
  asset_type?: string
  q?: string
}

export interface UserListParams extends ListParams {
  role?: UserRole
  status?: 'active' | 'inactive'
}

// ============================================================================
// Site Settings
// ============================================================================

export interface SiteSettings {
  id: number
  // General Settings
  site_name: string
  site_tagline?: string
  default_locale: Locale
  timezone: string
  // Branding
  primary_color: string
  secondary_color: string
  dark_mode_default: boolean
  logo_asset_id?: number
  favicon_url?: string
  // Contact Information
  company_name?: string
  support_email?: string
  phone_number?: string
  office_address?: string
  // Social Links
  twitter_url?: string
  linkedin_url?: string
  youtube_url?: string
  instagram_url?: string
  // SEO Defaults
  default_seo_title?: string
  default_seo_description?: string
  open_graph_image_url?: string
  // Integrations
  google_analytics_id?: string
  google_tag_manager_id?: string
  facebook_pixel_id?: string
  // Feature Toggles
  show_newsletter_cta: boolean
  show_client_logos: boolean
  show_testimonials: boolean
  enable_blog: boolean
  enable_comments: boolean
  // Metadata
  updated_at: string
  updated_by?: number
}

export interface SiteSettingsUpdate {
  // General Settings
  site_name?: string
  site_tagline?: string
  default_locale?: Locale
  timezone?: string
  // Branding
  primary_color?: string
  secondary_color?: string
  dark_mode_default?: boolean
  logo_asset_id?: number
  favicon_url?: string
  // Contact Information
  company_name?: string
  support_email?: string
  phone_number?: string
  office_address?: string
  // Social Links
  twitter_url?: string
  linkedin_url?: string
  youtube_url?: string
  instagram_url?: string
  // SEO Defaults
  default_seo_title?: string
  default_seo_description?: string
  open_graph_image_url?: string
  // Integrations
  google_analytics_id?: string
  google_tag_manager_id?: string
  facebook_pixel_id?: string
  // Feature Toggles
  show_newsletter_cta?: boolean
  show_client_logos?: boolean
  show_testimonials?: boolean
  enable_blog?: boolean
  enable_comments?: boolean
}

