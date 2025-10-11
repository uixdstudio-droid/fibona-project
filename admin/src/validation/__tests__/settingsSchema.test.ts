import { describe, it, expect } from 'vitest'
import { settingsSchema } from '../settingsSchema'

// Base fixture with all required fields
const baseFixture = {
  site_name: 'Test Site',
  site_tagline: 'Test Tagline',
  default_locale: 'en' as const,
  timezone: 'UTC',
  primary_color: '#3B82F6',
  secondary_color: '#8B5CF6',
  dark_mode_default: false,
  show_newsletter_cta: true,
  show_client_logos: true,
  show_testimonials: true,
  enable_blog: true,
  enable_comments: true,
}

describe('settingsSchema', () => {
  describe('URL validation', () => {
    it('should accept blank URLs for optional fields', async () => {
      const validData = {
        ...baseFixture,
        favicon_url: '', // Blank URL should pass
        twitter_url: '', // Blank URL should pass
        linkedin_url: '', // Blank URL should pass
        youtube_url: '', // Blank URL should pass
        instagram_url: '', // Blank URL should pass
        open_graph_image_url: '', // Blank URL should pass
      }

      await expect(settingsSchema.validate(validData)).resolves.toBeDefined()
    })

    it('should accept valid URLs', async () => {
      const validData = {
        ...baseFixture,
        favicon_url: 'https://example.com/favicon.ico',
        twitter_url: 'https://twitter.com/example',
        linkedin_url: 'https://linkedin.com/company/example',
        youtube_url: 'https://youtube.com/example',
        instagram_url: 'https://instagram.com/example',
        open_graph_image_url: 'https://example.com/og-image.jpg',
      }

      await expect(settingsSchema.validate(validData)).resolves.toBeDefined()
    })

    it('should reject invalid URLs', async () => {
      const invalidData = {
        ...baseFixture,
        favicon_url: 'not-a-valid-url',
      }

      await expect(settingsSchema.validate(invalidData)).rejects.toThrow()
    })
  })

  describe('Email validation', () => {
    it('should accept blank email for optional field', async () => {
      const validData = {
        ...baseFixture,
        support_email: '', // Blank email should pass
      }

      await expect(settingsSchema.validate(validData)).resolves.toBeDefined()
    })

    it('should accept valid email', async () => {
      const validData = {
        ...baseFixture,
        support_email: 'support@example.com',
      }

      await expect(settingsSchema.validate(validData)).resolves.toBeDefined()
    })

    it('should reject invalid email', async () => {
      const invalidData = {
        ...baseFixture,
        support_email: 'not-a-valid-email',
      }

      await expect(settingsSchema.validate(invalidData)).rejects.toThrow()
    })
  })

  describe('Color validation', () => {
    it('should accept valid hex colors', async () => {
      const validData = {
        ...baseFixture,
        primary_color: '#FF5733',
        secondary_color: '#33C3FF',
      }

      await expect(settingsSchema.validate(validData)).resolves.toBeDefined()
    })

    it('should reject invalid colors', async () => {
      const invalidData = {
        ...baseFixture,
        primary_color: 'not-a-color',
      }

      await expect(settingsSchema.validate(invalidData)).rejects.toThrow()
    })
  })

  describe('String length validation', () => {
    it('should accept strings within length limits', async () => {
      const validData = {
        ...baseFixture,
        site_name: 'A'.repeat(100), // Within 100 char limit
        site_tagline: 'B'.repeat(200), // Within 200 char limit
        default_seo_title: 'C'.repeat(60), // Within 60 char limit
        default_seo_description: 'D'.repeat(160), // Within 160 char limit
      }

      await expect(settingsSchema.validate(validData)).resolves.toBeDefined()
    })

    it('should reject strings exceeding length limits', async () => {
      const invalidData = {
        ...baseFixture,
        site_name: 'A'.repeat(101), // Exceeds 100 char limit
      }

      await expect(settingsSchema.validate(invalidData)).rejects.toThrow()
    })
  })

  describe('Required fields', () => {
    it('should require site_name', async () => {
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      const { site_name: _site_name, ...invalidData } = baseFixture

      await expect(settingsSchema.validate(invalidData)).rejects.toThrow(/site name is required/i)
    })

    it('should require default_locale', async () => {
      const { default_locale: _default_locale, ...invalidData } = baseFixture

      await expect(settingsSchema.validate(invalidData)).rejects.toThrow(/default locale is required/i)
    })

    it('should require timezone', async () => {
      const { timezone: _timezone, ...invalidData } = baseFixture

      await expect(settingsSchema.validate(invalidData)).rejects.toThrow(/timezone is required/i)
    })

    it('should require primary_color', async () => {
      const { primary_color: _primary_color, ...invalidData } = baseFixture

      await expect(settingsSchema.validate(invalidData)).rejects.toThrow(/primary color is required/i)
    })

    it('should require secondary_color', async () => {
      const { secondary_color: _secondary_color, ...invalidData } = baseFixture

      await expect(settingsSchema.validate(invalidData)).rejects.toThrow(/secondary color is required/i)
    })

    it('should require dark_mode_default', async () => {
      const { dark_mode_default: _dark_mode_default, ...invalidData } = baseFixture

      await expect(settingsSchema.validate(invalidData)).rejects.toThrow(/dark mode default is required/i)
    })

    it('should require show_newsletter_cta', async () => {
      const { show_newsletter_cta: _show_newsletter_cta, ...invalidData } = baseFixture

      await expect(settingsSchema.validate(invalidData)).rejects.toThrow(/newsletter cta toggle is required/i)
    })

    it('should require show_client_logos', async () => {
      const { show_client_logos: _show_client_logos, ...invalidData } = baseFixture

      await expect(settingsSchema.validate(invalidData)).rejects.toThrow(/client logos toggle is required/i)
    })

    it('should require show_testimonials', async () => {
      const { show_testimonials: _show_testimonials, ...invalidData } = baseFixture

      await expect(settingsSchema.validate(invalidData)).rejects.toThrow(/testimonials toggle is required/i)
    })

    it('should require enable_blog', async () => {
      const { enable_blog: _enable_blog, ...invalidData } = baseFixture

      await expect(settingsSchema.validate(invalidData)).rejects.toThrow(/blog toggle is required/i)
    })

    it('should require enable_comments', async () => {
      const { enable_comments: _enable_comments, ...invalidData } = baseFixture

      await expect(settingsSchema.validate(invalidData)).rejects.toThrow(/comments toggle is required/i)
    })
  })

  describe('Locale validation', () => {
    it('should accept valid locales', async () => {
      const validDataEn = {
        ...baseFixture,
        default_locale: 'en' as const,
      }

      const validDataFa = {
        ...baseFixture,
        default_locale: 'fa' as const,
      }

      await expect(settingsSchema.validate(validDataEn)).resolves.toBeDefined()
      await expect(settingsSchema.validate(validDataFa)).resolves.toBeDefined()
    })

    it('should reject invalid locales', async () => {
      const invalidData = {
        ...baseFixture,
        default_locale: 'invalid',
      }

      await expect(settingsSchema.validate(invalidData)).rejects.toThrow(/invalid locale/i)
    })
  })

  describe('Boolean fields', () => {
    it('should accept boolean values for feature toggles', async () => {
      const validData = {
        ...baseFixture,
        show_newsletter_cta: true,
        show_client_logos: false,
        show_testimonials: true,
        enable_blog: false,
        enable_comments: true,
        dark_mode_default: false,
      }

      await expect(settingsSchema.validate(validData)).resolves.toBeDefined()
    })
  })
})
