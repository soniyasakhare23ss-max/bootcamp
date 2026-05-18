// @ts-check
import { test, expect } from '@playwright/test';

test('Playwright docs - verify title and navigation', async ({ page }) => {
  // Open https://playwright.dev
  await page.goto('https://playwright.dev');

  // Assert page title contains 'Playwright'
  await expect(page).toHaveTitle(/Playwright/);

  // Click the 'Get started' link using role-based locator
  await page.getByRole('link', { name: 'Get started' }).click();

  // Assert URL contains '/docs/intro'
  await expect(page).toHaveURL(/\/docs\/intro/);
});
