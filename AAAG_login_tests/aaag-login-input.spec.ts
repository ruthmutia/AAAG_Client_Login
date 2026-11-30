import { test, expect } from '@playwright/test';

test.describe('Super Administrator Login', () => {
  test('Accepts input without submitting authentication', async ({ page }) => {
    // 1. Navigate to the Navigator login page.
    await page.goto('https://aaagnavigator.c9solutions.com.au/auth/login');

    // 2. Enter synthetic values and verify both fields accept them without submitting.
    const email = page.getByRole('textbox', { name: 'Email' });
    const password = page.getByRole('textbox', { name: /Password/ });
    await email.fill('qa-placeholder@example.invalid');
    await password.fill('not-a-real-password');
    await expect(email).toHaveValue('qa-placeholder@example.invalid');
    await expect(password).toHaveValue('not-a-real-password');
    await expect(page).toHaveURL(/\/auth\/login$/);
  });
});
