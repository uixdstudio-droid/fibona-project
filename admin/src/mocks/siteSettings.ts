import type { SiteSettings } from '../types/api'
import { Locale } from '../types/api'

export const MOCK_SITE_SETTINGS: SiteSettings = {
  id: 0,
  site_name: 'Fibona CMS (Mock)',
  site_tagline: 'Admin preview data only',
  default_locale: Locale.EN,
  timezone: 'UTC',
  primary_color: '#1976D2',
  secondary_color: '#424242',
  dark_mode_default: false,
  logo_asset_id: undefined,
  favicon_url: undefined,
  company_name: 'Fibona',
  support_email: 'support@example.com',
  phone_number: '+1 (555) 123-4567',
  office_address: '123 Demo Street, Example City',
  twitter_url: undefined,
  linkedin_url: undefined,
  youtube_url: undefined,
  instagram_url: undefined,
  default_seo_title: 'Fibona CMS',
  default_seo_description: 'Mock data for local admin preview',
  open_graph_image_url: undefined,
  google_analytics_id: undefined,
  google_tag_manager_id: undefined,
  facebook_pixel_id: undefined,
  show_newsletter_cta: true,
  show_client_logos: true,
  show_testimonials: true,
  enable_blog: false,
  enable_comments: false,
  updated_at: new Date().toISOString(),
  updated_by: undefined,
}

export default MOCK_SITE_SETTINGS
