import { test, expect } from '@playwright/test';

test.describe('Smoke Tests', () => {
  test('homepage loads successfully', async ({ page }) => {
    await page.goto('/');
    
    // Check if the page loads without errors
    await expect(page).toHaveTitle(/NBC Website/);
    
    // Check for main content
    await expect(page.locator('h1')).toBeVisible();
    await expect(page.locator('nav')).toBeVisible();
  });

  test('language switching works', async ({ page }) => {
    await page.goto('/');
    
    // Test English to Persian switch
    await page.click('[data-testid="language-switcher"]');
    await page.waitForURL(/\/fa\//);
    
    // Check if content is in Persian
    const title = await page.textContent('h1');
    expect(title).toBeTruthy();
    
    // Test Persian to English switch
    await page.click('[data-testid="language-switcher"]');
    await page.waitForURL(/\/en\//);
    
    // Check if content is in English
    const englishTitle = await page.textContent('h1');
    expect(englishTitle).toBeTruthy();
  });

  test('navigation works', async ({ page }) => {
    await page.goto('/');
    
    // Test navigation to different pages
    const navLinks = page.locator('nav a');
    const linkCount = await navLinks.count();
    
    for (let i = 0; i < Math.min(linkCount, 5); i++) {
      const link = navLinks.nth(i);
      const href = await link.getAttribute('href');
      
      if (href && !href.startsWith('#')) {
        await link.click();
        await page.waitForLoadState('networkidle');
        
        // Check if page loaded successfully
        expect(page.url()).toContain(href);
      }
    }
  });

  test('RFQ form is accessible', async ({ page }) => {
    await page.goto('/rfq');
    
    // Check if RFQ form loads
    await expect(page.locator('form')).toBeVisible();
    await expect(page.locator('input[type="text"]')).toBeVisible();
  });

  test('responsive design works', async ({ page }) => {
    // Test mobile viewport
    await page.setViewportSize({ width: 375, height: 667 });
    await page.goto('/');
    
    // Check if mobile menu is accessible
    const mobileMenuButton = page.locator('[data-testid="mobile-menu-button"]');
    if (await mobileMenuButton.isVisible()) {
      await mobileMenuButton.click();
      await expect(page.locator('[data-testid="mobile-menu"]')).toBeVisible();
    }
    
    // Test desktop viewport
    await page.setViewportSize({ width: 1280, height: 720 });
    await page.goto('/');
    
    // Check if desktop navigation is visible
    await expect(page.locator('nav')).toBeVisible();
  });
});
