import { test, expect } from '@playwright/test';

test.describe('Automation Exercise - Login', () => {
  test('Valid login with scoped locators', async ({ page }) => {
    // Go to homepage
    await page.goto('/');

    // Click on "Signup / Login"
    await page.getByRole('link', { name: 'Signup / Login' }).click();

    // Scope: Login form only
    const loginForm = page.locator('form').filter({ hasText: 'Login' });
    const emailField = loginForm.getByPlaceholder('Email Address');
    const passwordField = loginForm.getByPlaceholder('Password');
    const loginButton = loginForm.getByRole('button', { name: 'Login' });

    // Assertions - email field
    await expect(emailField).toBeVisible();
    await expect(emailField).toHaveValue('');
    await emailField.fill('mariannegcecilio@gmail.com');
    await expect(emailField).toHaveValue('mariannegcecilio@gmail.com');

    // Assertions - password field
    await expect(passwordField).toBeVisible();
    await passwordField.fill('test123'); // 
    await expect(passwordField).toHaveValue('test123');

    // Click login
    await loginButton.click();

    // Assertions - successful login
    await expect(page.getByText('Logged in as marianne')).toBeVisible();
  });
});
