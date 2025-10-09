import * as yup from 'yup'

const hexColorRegex = /^#[0-9A-Fa-f]{6}$/
const urlRegex = /^https?:\/\/.+/

export const settingsSchema = yup.object({
  // General Settings
  site_name: yup
    .string()
    .required('Site name is required')
    .min(1, 'Site name must be at least 1 character')
    .max(100, 'Site name must be at most 100 characters'),
  site_tagline: yup
    .string()
    .nullable()
    .max(200, 'Site tagline must be at most 200 characters'),
  default_locale: yup
    .string()
    .required('Default locale is required')
    .oneOf(['en', 'fa'], 'Invalid locale'),
  timezone: yup
    .string()
    .required('Timezone is required'),

  // Branding
  primary_color: yup
    .string()
    .required('Primary color is required')
    .matches(hexColorRegex, 'Primary color must be in hex format (#RRGGBB)'),
  secondary_color: yup
    .string()
    .required('Secondary color is required')
    .matches(hexColorRegex, 'Secondary color must be in hex format (#RRGGBB)'),
  dark_mode_default: yup
    .boolean()
    .required('Dark mode default is required'),
  logo_asset_id: yup
    .number()
    .nullable()
    .positive('Logo asset ID must be positive'),
  favicon_url: yup
    .string()
    .nullable()
    .max(500, 'Favicon URL must be at most 500 characters')
    .matches(urlRegex, 'Favicon URL must start with http:// or https://'),

  // Contact Information
  company_name: yup
    .string()
    .nullable()
    .max(100, 'Company name must be at most 100 characters'),
  support_email: yup
    .string()
    .nullable()
    .email('Invalid email format')
    .max(255, 'Support email must be at most 255 characters'),
  phone_number: yup
    .string()
    .nullable()
    .max(50, 'Phone number must be at most 50 characters'),
  office_address: yup
    .string()
    .nullable()
    .max(500, 'Office address must be at most 500 characters'),

  // Social Links
  twitter_url: yup
    .string()
    .nullable()
    .max(255, 'Twitter URL must be at most 255 characters')
    .matches(urlRegex, 'Twitter URL must start with http:// or https://'),
  linkedin_url: yup
    .string()
    .nullable()
    .max(255, 'LinkedIn URL must be at most 255 characters')
    .matches(urlRegex, 'LinkedIn URL must start with http:// or https://'),
  youtube_url: yup
    .string()
    .nullable()
    .max(255, 'YouTube URL must be at most 255 characters')
    .matches(urlRegex, 'YouTube URL must start with http:// or https://'),
  instagram_url: yup
    .string()
    .nullable()
    .max(255, 'Instagram URL must be at most 255 characters')
    .matches(urlRegex, 'Instagram URL must start with http:// or https://'),

  // SEO Defaults
  default_seo_title: yup
    .string()
    .nullable()
    .max(60, 'Default SEO title must be at most 60 characters'),
  default_seo_description: yup
    .string()
    .nullable()
    .max(160, 'Default SEO description must be at most 160 characters'),
  open_graph_image_url: yup
    .string()
    .nullable()
    .max(500, 'Open Graph image URL must be at most 500 characters')
    .matches(urlRegex, 'Open Graph image URL must start with http:// or https://'),

  // Integrations
  google_analytics_id: yup
    .string()
    .nullable()
    .max(50, 'Google Analytics ID must be at most 50 characters'),
  google_tag_manager_id: yup
    .string()
    .nullable()
    .max(50, 'Google Tag Manager ID must be at most 50 characters'),
  facebook_pixel_id: yup
    .string()
    .nullable()
    .max(50, 'Facebook Pixel ID must be at most 50 characters'),

  // Feature Toggles
  show_newsletter_cta: yup
    .boolean()
    .required('Newsletter CTA toggle is required'),
  show_client_logos: yup
    .boolean()
    .required('Client logos toggle is required'),
  show_testimonials: yup
    .boolean()
    .required('Testimonials toggle is required'),
  enable_blog: yup
    .boolean()
    .required('Blog toggle is required'),
  enable_comments: yup
    .boolean()
    .required('Comments toggle is required'),
})

export type SettingsFormData = yup.InferType<typeof settingsSchema>

