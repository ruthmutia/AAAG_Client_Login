import { test, expect } from '@playwright/test';

test.describe('Super Administrator Login', () => {
  test('Empty submission does not grant access', async ({ page }) => {
    // 1. Navigate to the login page in a fresh blank state.
    await page.goto('https://aaagnavigator.c9solutions.com.au/auth/login');

    // 2. Click Login once with both fields empty.
    await page.getByRole('button', { name: 'Login' }).click();

    // 3. Verify the user remains on the login page and the form is still available.
    await expect(page).toHaveURL(/\/auth\/login$/);
    await expect(page.getByRole('heading', { name: 'Welcome to Navigator' })).toBeVisible();
    await expect(page.getByRole('textbox', { name: 'Email' })).toBeVisible();
    await expect(page.getByRole('textbox', { name: /Password/ })).toBeVisible();
  });
});
