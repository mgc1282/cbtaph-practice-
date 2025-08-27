import { test, expect } from '@playwright/test';
// Imports Playwright's test runner and assertion library.

test.describe('Test 1 - Grouping, Hooks, Steps, Annotations, Tagging', () => {
// Groups related tests together for better organization and shared setup/teardown.

    test.beforeEach(async ({ page }) => {
        // Navigate to the base URL before each test
        await page.goto('https://automationexercise.com');
        // Ensures every test starts from the home page.
    });

    test('@smoke Verify home page title', async ({ page }) => {
        // Test tagged as @smoke for quick checks.
        await test.step('Step 1: Assert title', async () => {
            // Defines a step for reporting and debugging.
            await expect(page.getByRole('heading', { name: 'AutomationExercise' })).toBeVisible();
            // Asserts the main heading is visible.

            await expect(page.locator('#slider-carousel')).toContainText('AutomationExercise');
            // Asserts the carousel contains the expected text.
        });
    });
    // Common errors: Wrong heading text, selector not matching, page not loaded, carousel missing.

    test('@regression Verify Home header', async ({ page }) => {
        // Test tagged as @regression for full regression runs.
        await test.step('Step 2: Assert header is visible', async () => {
            // Defines a step for reporting and debugging.
            await expect(page.locator('#header')).toContainText('Home');
            // Asserts the header contains the text "Home".
        });
    });
    // Common errors: Header selector changed, text not present, page not loaded.

    test('@regression Verify footer text', async ({ page }) => {
        // Another regression test.
        await expect(page.locator('footer')).toContainText('Copyright © 2021 All rights');
        // Asserts the footer contains the copyright text.
    });
    // Common errors: Footer selector changed, text updated (year changed), footer not loaded.
});
/*
** Common errors across these tests:

Selector mismatches: If the page structure or IDs/classes change, locators will fail.
Text changes: If the site updates text (e.g., copyright year), assertions will fail.
Navigation issues: If the site is down or slow, page.goto may timeout.
Tagging/annotation issues: Tags like @smoke and @regression are for organization; Playwright does not filter by them unless you use a plugin or custom logic.
Missing elements: If the page fails to load fully, elements may not be present.

Tip:
Always check the Playwright HTML report and console output for details if a test fails.
*/