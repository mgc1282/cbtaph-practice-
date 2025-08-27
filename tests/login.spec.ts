import { test, expect } from '@playwright/test';
// Imports Playwright's test runner and assertion library.

test('Should be able to login', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');
  // Navigates to the Sauce Demo login page.

  await expect(page).toHaveURL('https://www.saucedemo.com/');
  // Asserts the current URL is correct.

  await page.locator('[data-test="username"]').fill('standard_user');
  // Fills in the username field with a valid username.

  await page.locator('[data-test="password"]').fill('secret_sauce');
  // Fills in the password field with a valid password.

  await page.locator('[data-test="login-button"]').click();
  // Clicks the login button.

  await page.getByText('Swag Labs').click();
  // Clicks the "Swag Labs" text (not usually needed after login).

  await expect(page.getByText('Swag Labs')).toBeVisible();
  // Asserts that "Swag Labs" text is visible after login.

  await expect(page.locator('[data-test="primary-header"]')).toContainText('Swag Labs');
  // Asserts that the primary header contains "Swag Labs".
});
// Common errors: Wrong selectors, credentials typo, page not loaded, clicking "Swag Labs" may not be needed, selector '[data-test="primary-header"]' may not exist.

test('Should not be able to login with invalid credentials', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');
  // Navigates to the login page.

  await expect(page).toHaveURL('https://www.saucedemo.com/');
  // Asserts the current URL is correct.

  // Attempt to login with invalid credentials
  await page.locator('[data-test="username"]').fill('standarduser'); //intentionally incorrect username
  // await page.locator('[data-test="username"]').fill('standard_user'); //correct
  await page.locator('[data-test="password"]').fill('secret_sauce');
  // Fills in the password field.

  await page.locator('[data-test="login-button"]').click();
  // Clicks the login button.

  await expect(page.locator('[data-test="error"]')).toBeVisible();
  // Asserts that the error message is visible.

  await expect(page.locator('[data-test="error"]')).toContainText('Epic sadface: Username and password do not match any user in this service');
  // Asserts that the error message contains the expected text.

  await expect(page.locator('[data-test="login-container"]')).toMatchAriaSnapshot(`
    - textbox "Username": standarduser
    - textbox "Password": secret_sauce
    - 'heading "Epic sadface: Username and password do not match any user in this service" [level=3]':
      - button
    - button "Login"
    `);
  // Matches the ARIA snapshot for accessibility checks.

  await page.screenshot({ path: 'screenshot.png' });
  // Takes a screenshot of the current page state.
});
// Common errors: Wrong selectors, error message text changes, ARIA snapshot mismatch, 
// screenshot path issues, page not loaded.

/*
**  Common Errors

Selector mismatch: If [data-test="username"], [data-test="password"], 
[data-test="login-button"], [data-test="error"], or [data-test="primary-header"] 
selectors change, actions or assertions will fail.

Text changes: If the error message or header text changes, assertions will fail.

Page not loaded: If navigation fails or the page is slow, actions/assertions may fail.

Unnecessary clicks: Clicking "Swag Labs" after login may not be needed and could cause 
errors if the element is not clickable.

ARIA snapshot mismatch: If the page structure or accessibility attributes change, the ARIA 
snapshot assertion will fail.

Screenshot issues: If the path is invalid or there are permission issues, the screenshot may 
not be saved.

Tip:
Always check selector accuracy, expected page content, and review Playwright’s HTML report 
and console output for details if a test fails.
*/