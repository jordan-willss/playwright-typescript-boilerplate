import { test, expect } from '@playwright/test';

// This test assesses that Playwright is set up correctly
test('Example test', async ({ page }) => {
  await page.goto('/'); // Navigate to the base URL found in playwright.config.ts

  await expect(page).toHaveTitle(/Playwright Playground/); // Check the title of the page
});
