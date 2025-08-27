import { test, expect } from '@playwright/test';
// Imports Playwright's test runner and assertion library.

test.describe('Example Visual Testing', () => {
// Groups related visual tests for organization.

    test('Products page screenshot comparison', async ({ page }) => {
    // Defines a test for screenshot comparison on the Products page.

        //Login
        await page.goto('https://www.saucedemo.com/');
        // Navigates to the Sauce Demo login page.

        await page.fill('[data-test="username"]', 'standard_user');
        // Fills in the username field.

        await page.fill('[data-test="password"]', 'secret_sauce');
        // Fills in the password field.

        await page.click('[data-test="login-button"]');
        // Clicks the login button.

        await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
        // Asserts that the page navigated to the inventory page after login.

        //  Take a screenshot of the Heading
        await expect(page.getByText('Swag Labs')).toBeVisible();
        // Asserts that the "Swag Labs" heading is visible.

        // Compare the screenshot
        await expect(page).toHaveScreenshot('swag-labs.png', {
            maxDiffPixels: 100,
            threshold: 0.50,
            animations: 'disabled',
        });
        // Takes a screenshot of the full page and compares it to 'swag-labs.png'.
        // Allows up to 100 differing pixels and a threshold of 0.50 for comparison.
        // Disables animations for consistency.
    });
});
// Common Errors
// Selector mismatch: If [data-test="username"], [data-test="password"], [data-test="login-button"], or "Swag Labs" text changes, actions or assertions will fail.
// Wrong credentials: If the username or password is incorrect, login will fail and navigation to /inventory.html won’t happen.
// Screenshot baseline missing: If swag-labs.png does not exist, Playwright will create it on the first run, but future runs may fail if the UI changes.
// Visual differences: If the UI changes (layout, colors, fonts, etc.), the screenshot comparison will fail due to pixel differences.
// Animations not disabled: If animations are not properly disabled, screenshots may differ between runs.
// Timeouts: If the page loads slowly, assertions may fail.
// Test environment differences: Running tests on different machines, browsers, or resolutions can cause screenshot mismatches.
// Tip:
// Always review the Playwright HTML report for visual diff details if a test fails. Make sure your baseline screenshot is up-to-date and your test environment is consistent.