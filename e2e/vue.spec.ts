import { test, expect } from '@playwright/test';

// See here how to get started:
// https://playwright.dev/docs/intro
test('visits the app root url', async ({ page }) => {
  await page.goto('/');
  // Check that the page loads with Persian content (default language)
  await expect(page.locator('h1')).toContainText('بازاریابی تمام‌قیفی با اطمینان از انطباق');
})
