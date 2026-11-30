import { test, expect } from '@playwright/test';

test('Navigator login page is available', async ({ page }) => {
  await page.goto('https://aaagnavigator.c9solutions.com.au/auth/login');
  await expect(page.getByRole('heading', { name: 'Welcome to Navigator' })).toBeVisible();
});
