import { test, expect } from '@playwright/test';

const loginUrl = 'https://aaagnavigator.c9solutions.com.au/auth/login';

test.describe('AAAG Navigator login page', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(loginUrl);
  });

  test('displays the login controls and CAPTCHA validation', async ({ page }) => {
    await expect(page).toHaveTitle('Australis | Asset Advisory Group');
    await expect(page.getByRole('heading', { name: 'Welcome to Navigator' })).toBeVisible();
    await expect(page.getByRole('textbox', { name: 'Email' })).toBeVisible();
    await expect(page.getByRole('textbox', { name: /Password/ })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Login' })).toBeVisible();
    await expect(page.locator('iframe[title="reCAPTCHA"]')).toBeAttached();
  });

  test('accepts synthetic field values without submitting the form', async ({ page }) => {
    const email = page.getByRole('textbox', { name: 'Email' });
    const password = page.getByRole('textbox', { name: /Password/ });

    await email.fill('qa.invalid@example.test');
    await password.fill('not-a-real-password');

    await expect(email).toHaveValue('qa.invalid@example.test');
    await expect(password).toHaveValue('not-a-real-password');
    await expect(page).toHaveURL(loginUrl);
  });

  test('identifies malformed email at the client boundary without submitting', async ({ page }) => {
    const email = page.getByRole('textbox', { name: 'Email' });

    await email.fill('not-an-email');

    await expect(email).toHaveValue('not-an-email');
    expect(await email.evaluate(input => (input as HTMLInputElement).validity.typeMismatch)).toBe(true);
    await expect(page).toHaveURL(loginUrl);
  });
});
