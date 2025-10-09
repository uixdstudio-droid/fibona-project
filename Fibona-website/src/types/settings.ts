export interface SiteSettings {
  // General Settings
  site_name: string
  site_tagline?: string
  default_locale: 'en' | 'fa'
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
}

// Baked-in defaults for fallback when API fails
export const DEFAULT_SETTINGS: SiteSettings = {
  site_name: 'Fibona',
  site_tagline: 'End-to-end marketing solutions for regulated industries',
  default_locale: 'fa',
  timezone: 'UTC',
  primary_color: '#3b82f6',
  secondary_color: '#6b7280',
  dark_mode_default: false,
  company_name: 'Fibona',
  support_email: 'support@fibona.com',
  phone_number: '+1 (555) 123-4567',
  office_address: '123 Business St, Tech City, TC 12345',
  twitter_url: 'https://twitter.com/fibona',
  linkedin_url: 'https://linkedin.com/company/fibona',
  show_newsletter_cta: true,
  show_client_logos: true,
  show_testimonials: true,
  enable_blog: false,
  enable_comments: false,
}
