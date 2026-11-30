import { test, expect } from '@playwright/test';

test.describe('Super Administrator Login', () => {
  test('Displays all required login controls', async ({ page }) => {
    // 1. Navigate to the Navigator login page.
    await page.goto('https://aaagnavigator.c9solutions.com.au/auth/login');

    // 2. Verify the page title and heading.
    await expect(page).toHaveTitle('Australis | Asset Advisory Group');
    await expect(page.getByRole('heading', { name: 'Welcome to Navigator' })).toBeVisible();

    // 3. Verify the email and password fields, Login button, and CAPTCHA indicator.
    await expect(page.getByRole('textbox', { name: 'Email' })).toBeVisible();
    await expect(page.getByRole('textbox', { name: /Password/ })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Login' })).toBeVisible();
    await expect(page.locator('iframe[src*="recaptcha"]').first()).toBeVisible();
  });
});
