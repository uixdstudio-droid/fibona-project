import { test, expect } from '@playwright/test'

// Mock settings fixture with toggles ON
const SETTINGS_ON = {
  site_name: 'Test Site',
  site_tagline: 'Test Tagline',
  default_locale: 'en',
  timezone: 'UTC',
  primary_color: '#3B82F6',
  secondary_color: '#8B5CF6',
  dark_mode_default: false,
  show_newsletter_cta: true,
  show_client_logos: true,
  show_testimonials: true,
  enable_blog: true,
  enable_comments: true
}

// Mock settings fixture with toggles OFF
const SETTINGS_OFF = {
  ...SETTINGS_ON,
  show_newsletter_cta: false,
  show_client_logos: false,
  show_testimonials: false
}

test.describe('Feature Toggles - ON State', () => {
  test.beforeEach(async ({ page }) => {
    // Intercept settings API and return toggles ON
    await page.route('**/api/v1/settings', route => {
      route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify(SETTINGS_ON)
      })
    })
  })

  test.afterEach(async ({ page }) => {
    // Clean up route handler to prevent leaking into other test suites
    await page.unroute('**/api/v1/settings')
  })

  test('newsletter CTA is visible when toggle is ON', async ({ page }) => {
    await page.goto('/en/')
    await page.waitForLoadState('domcontentloaded')

    // Newsletter section should be visible
    const newsletter = page.locator('text=Stay Ahead of Market Shifts')
    await expect(newsletter).toBeVisible()
  })

  test('testimonials section is visible when toggle is ON', async ({ page }) => {
    await page.goto('/en/')
    await page.waitForLoadState('domcontentloaded')

    // Testimonials section should be visible
    const testimonials = page.locator('text=Trusted by Industry Leaders')
    await expect(testimonials).toBeVisible()
  })

  test('client logos section is visible when toggle is ON', async ({ page }) => {
    await page.goto('/en/')
    await page.waitForLoadState('domcontentloaded')

    // Trust indicators should be visible
    const trustIndicators = page.locator('text=/ISO 9001|Client Growth/i').first()
    await expect(trustIndicators).toBeVisible()
  })
})

test.describe('Feature Toggles - OFF State', () => {
  test.beforeEach(async ({ page }) => {
    // Intercept settings API and return toggles OFF
    await page.route('**/api/v1/settings', route => {
      route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify(SETTINGS_OFF)
      })
    })
  })

  test.afterEach(async ({ page }) => {
    // Clean up route handler to prevent leaking into other test suites
    await page.unroute('**/api/v1/settings')
  })

  test('newsletter CTA is hidden when toggle is OFF', async ({ page }) => {
    await page.goto('/en/')
    await page.waitForLoadState('domcontentloaded')

    // Newsletter section should NOT be visible
    const newsletter = page.locator('text=Stay Ahead of Market Shifts')
    await expect(newsletter).toBeHidden()
  })

  test('testimonials section is hidden when toggle is OFF', async ({ page }) => {
    await page.goto('/en/')
    await page.waitForLoadState('domcontentloaded')

    // Testimonials section should NOT be visible
    const testimonials = page.locator('text=Trusted by Industry Leaders')
    await expect(testimonials).toBeHidden()
  })

  test('client logos section is hidden when toggle is OFF', async ({ page }) => {
    await page.goto('/en/')
    await page.waitForLoadState('domcontentloaded')

    // Trust indicators should NOT be visible
    const trustIndicators = page.locator('text=/ISO 9001|Client Growth/i')
    await expect(trustIndicators).toBeHidden()
  })
})

test.describe('Dynamic Settings Integration', () => {
  test.afterEach(async ({ page }) => {
    // Clean up route handlers after each test
    await page.unroute('**/api/v1/settings')
  })

  test('settings API is called and structured correctly', async ({ page }) => {
    let settingsData: Record<string, unknown> | null = null

    // Intercept settings API to capture response
    await page.route('**/api/v1/settings', route => {
      const mockSettings = {
        ...SETTINGS_ON,
        support_email: 'test@fibona.com',
        phone_number: '+1-555-0100',
        office_address: '123 Test St, Test City'
      }
      settingsData = mockSettings
      route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify(mockSettings)
      })
    })

    await page.goto('/en/')
    await page.waitForLoadState('domcontentloaded')

    // Verify settings structure
    expect(settingsData).toBeTruthy()
    expect(settingsData).toHaveProperty('site_name')
    expect(settingsData).toHaveProperty('primary_color')
    expect(settingsData).toHaveProperty('show_newsletter_cta')
  })

  test('contact page displays dynamic settings', async ({ page }) => {
    // Mock settings with specific contact info
    const MOCK_EMAIL = 'dynamic-test@fibona.com'
    const MOCK_PHONE = '+98-21-TEST-1234'
    const MOCK_ADDRESS = 'Dynamic Test Address, Tehran, Iran'

    await page.route('**/api/v1/settings', route => {
      route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({
          ...SETTINGS_ON,
          support_email: MOCK_EMAIL,
          phone_number: MOCK_PHONE,
          office_address: MOCK_ADDRESS
        })
      })
    })

    await page.goto('/en/contact')
    await page.waitForLoadState('domcontentloaded')

    // Assert that MOCKED values actually render (not just i18n fallbacks)
    await expect(page.locator(`text=${MOCK_EMAIL}`)).toBeVisible()
    await expect(page.locator(`text=${MOCK_PHONE}`)).toBeVisible()
    await expect(page.locator(`text=${MOCK_ADDRESS}`)).toBeVisible()
  })
})

test.describe('Per-Route SEO Meta Tags', () => {
  test.afterEach(async ({ page }) => {
    // Clean up route handlers after each test
    await page.unroute('**/api/v1/settings')
  })

  test('each page has unique SEO meta tags', async ({ page }) => {
    // Mock settings for consistent testing
    await page.route('**/api/v1/settings', route => {
      route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify(SETTINGS_ON)
      })
    })

    // Test Home page
    await page.goto('/en/')
    await page.waitForLoadState('domcontentloaded')
    const homeTitle = await page.title()
    expect(homeTitle).toBeTruthy()
    expect(homeTitle.length).toBeGreaterThan(0)

    // Test Contact page
    await page.goto('/en/contact')
    await page.waitForLoadState('domcontentloaded')
    const contactTitle = await page.title()
    expect(contactTitle).toBeTruthy()
    expect(contactTitle).not.toBe(homeTitle) // Should be different from home

    // Test Services page
    await page.goto('/en/services')
    await page.waitForLoadState('domcontentloaded')
    const servicesTitle = await page.title()
    expect(servicesTitle).toBeTruthy()
    expect(servicesTitle).not.toBe(homeTitle)
    expect(servicesTitle).not.toBe(contactTitle)
  })

  test('SEO meta tags update on locale change', async ({ page }) => {
    await page.route('**/api/v1/settings', route => {
      route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify(SETTINGS_ON)
      })
    })

    // Start on EN
    await page.goto('/en/')
    await page.waitForLoadState('domcontentloaded')
    const enTitle = await page.title()

    // Switch to FA
    await page.goto('/fa/')
    await page.waitForLoadState('domcontentloaded')
    const faTitle = await page.title()

    // Titles should be different (localized)
    expect(enTitle).not.toBe(faTitle)
  })
})

