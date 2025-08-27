import { test, expect } from '@playwright/test';
// Imports Playwright's test runner and assertion library.

test.describe('Automation Exercise - Login', () => {
// Groups related login tests for organization.

  test('Valid login with scoped locators', async ({ page }) => {
    // Defines a test for valid login using scoped locators.

    // Go to homepage
    await page.goto('/');
    // Navigates to the base URL (set in Playwright config).

    // Click on "Signup / Login"
    await page.getByRole('link', { name: 'Signup / Login' }).click();
    // Clicks the "Signup / Login" link.

    // Scope: Login form only
    const loginForm = page.locator('form').filter({ hasText: 'Login' });
    // Finds the login form by filtering forms that contain the text "Login".

    const emailField = loginForm.getByPlaceholder('Email Address');
    // Finds the email input field within the login form by its placeholder.

    const passwordField = loginForm.getByPlaceholder('Password');
    // Finds the password input field within the login form by its placeholder.

    const loginButton = loginForm.getByRole('button', { name: 'Login' });
    // Finds the login button within the login form by its role and name.

    // Assertions - email field
    await expect(emailField).toBeVisible();
    // Asserts that the email field is visible.

    await expect(emailField).toHaveValue('');
    // Asserts that the email field is initially empty.

    await emailField.fill('mariannegcecilio@gmail.com');
    // Fills the email field with the test email.

    await expect(emailField).toHaveValue('mariannegcecilio@gmail.com');
    // Asserts that the email field now contains the entered email.

    // Assertions - password field
    await expect(passwordField).toBeVisible();
    // Asserts that the password field is visible.

    await passwordField.fill('test123');  
    // Fills the password field with the test password.

    await expect(passwordField).toHaveValue('test123');
    // Asserts that the password field now contains the entered password.

    // Click login
    await loginButton.click();
    // Clicks the login button to submit the form.

    // Assertions - successful login
    await expect(page.getByText('Logged in as marianne')).toBeVisible();
    // Asserts that the "Logged in as marianne" text is visible, confirming successful login.
  });
});
// Common Errors
// Selector mismatch: If the "Signup / Login" link, form, placeholders, or button text changes, locators will fail.
// Base URL issues: If the base URL is not set correctly in Playwright config, navigation may fail.
// Field not visible: If the email or password field is hidden or not rendered, assertions will fail.
// Wrong credentials: If the email or password is incorrect, login will fail and the success message will not appear.
// Timing issues: If the page loads slowly, elements may not be ready when assertions run.
// Text changes: If the success message changes (e.g., "Logged in as marianne" is updated), the final assertion will fail.
// Multiple forms: If there are multiple forms with "Login" text, the filter may select the wrong one.
// Tip:
// Always check selector accuracy, expected page content, and review Playwright’s HTML report and console output for details if a test fails.