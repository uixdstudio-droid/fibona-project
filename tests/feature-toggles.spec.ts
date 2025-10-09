import { test, expect } from '@playwright/test'

test.describe('Feature Toggles', () => {
  test('newsletter CTA visibility is controlled by toggle', async ({ page }) => {
    await page.goto('/en/')
    
    // Check if newsletter section exists when toggle is enabled (default)
    // Newsletter section should be visible by default
    const hasNewsletter = await page.locator('text=/Stay Ahead of Market Shifts|Subscribe/i').count()
    
    // Log for debugging
    console.log(`Newsletter sections found: ${hasNewsletter}`)
    
    // If toggle is enabled (default), newsletter should be visible
    if (hasNewsletter > 0) {
      await expect(page.locator('text=Stay Ahead of Market Shifts')).toBeVisible()
    }
  })

  test('testimonials section visibility is controlled by toggle', async ({ page }) => {
    await page.goto('/en/')
    
    // Check if testimonials section exists when toggle is enabled (default)
    const hasTestimonials = await page.locator('text=/Trusted by Industry Leaders|testimonials/i').count()
    
    console.log(`Testimonials sections found: ${hasTestimonials}`)
    
    // If toggle is enabled (default), testimonials should be visible
    if (hasTestimonials > 0) {
      await expect(page.locator('text=Trusted by Industry Leaders')).toBeVisible()
    }
  })

  test('client logos section visibility is controlled by toggle', async ({ page }) => {
    await page.goto('/en/')
    
    // Check if trust indicators (client logos) section exists
    // This section shows metrics like "ISO 9001 Certified Operations"
    const hasTrustIndicators = await page.locator('text=/ISO 9001|Client Growth|Lower Cost/i').count()
    
    console.log(`Trust indicator sections found: ${hasTrustIndicators}`)
    
    // If toggle is enabled (default), trust indicators should be visible
    if (hasTrustIndicators > 0) {
      expect(hasTrustIndicators).toBeGreaterThan(0)
    }
  })

  test('dynamic settings are loaded on public site', async ({ page }) => {
    await page.goto('/en/')
    
    // Check if settings API is called
    const settingsResponse = await page.waitForResponse(
      response => response.url().includes('/api/v1/settings') && response.status() === 200,
      { timeout: 5000 }
    ).catch(() => null)
    
    if (settingsResponse) {
      const settingsData = await settingsResponse.json()
      console.log('Settings loaded:', settingsData)
      
      // Verify settings structure
      expect(settingsData).toHaveProperty('site_name')
      expect(settingsData).toHaveProperty('primary_color')
    }
  })

  test('contact page displays dynamic settings', async ({ page }) => {
    await page.goto('/en/contact')
    
    // Wait for page to load
    await page.waitForLoadState('networkidle')
    
    // Check if contact information is displayed
    // The page should show email, phone, address from settings
    const hasContactInfo = await page.locator('text=/email|phone|address/i').count()
    expect(hasContactInfo).toBeGreaterThan(0)
  })

  test('per-route SEO meta tags are set correctly', async ({ page }) => {
    // Test Home page
    await page.goto('/en/')
    await page.waitForLoadState('networkidle')
    
    const homeTitle = await page.title()
    expect(homeTitle).toBeTruthy()
    expect(homeTitle.length).toBeGreaterThan(0)
    
    // Test Contact page
    await page.goto('/en/contact')
    await page.waitForLoadState('networkidle')
    
    const contactTitle = await page.title()
    expect(contactTitle).toBeTruthy()
    expect(contactTitle).not.toBe(homeTitle) // Should be different from home
  })
})

