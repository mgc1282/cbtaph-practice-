import { test, expect } from '@playwright/test';
// Imports Playwright's test runner and assertion library.

test.describe('@regression Test 2 - Skipps/Only/Slow/Fixme', () => {
// Groups related tests for organization and shared setup.

    test.beforeEach(async ({ page }) => {
        await page.goto('/');
        // Navigates to the base URL before each test.
    });

    test('Conditional Skip Example', async ({ page }) => {
        const featureEnabled = false; // pretend a feature flag
        test.skip(!featureEnabled, 'Skipping because the feature flag is off');
        // Skips this test if featureEnabled is false.

        await expect(page).toHaveTitle('Automation Exercise');
        // Asserts the page title.
    });
    // Common errors: Typo in title, base URL not set, skip condition logic error.

    // test.only('Local focus test (do not commit with .only)', async ({ page }) => {
    //     await expect(page.getByRole('link', { name: ' Home' })).toBeVisible();
    // });
    // This test is commented out. If .only is used, only this test runs (useful for debugging).
    // Common errors: Accidentally committing .only, causing only one test to run in CI.

    test('Slow test sample', async ({ page }, testInfo) => {
        testInfo.slow();
        // Marks this test as slow for reporting.

        await page.waitForTimeout(5000); // wait for 5 seconds
        // Simulates a slow operation.

        await expect(page.getByRole('link', { name: ' Home' })).toBeVisible();
        // Asserts the home link is visible.
    });
    // Common errors: Timeout too short for slow tests, selector mismatch, page not loaded.

    test.fixme('Known broken test until bug is fixed', async ({ page }) => {
        // This test is marked as fixme and will be reported as skipped.
        await page.goto('/non-existent-page'); // This will fail
        // Navigates to a page that does not exist.

        // await expect(page.locator('h2')).toBeVisible(); // This line will fail
        // Would fail because the element does not exist.

        await expect(page).toHaveTitle('Non-existent Page'); // This will fail
        // Asserts a title that won't match, but test is marked as fixme so it won't fail the suite.
    });
    // Common errors: Using fixme for tests that are not actually broken, not removing fixme after bug is fixed.
});
/*
**Common errors across these tests:

Incorrect skip/fixme usage: Accidentally skipping important tests or forgetting to remove .only or .fixme.
Selector mismatches: If the page structure changes, locators will fail.
Timeouts: Slow tests may fail if global timeouts are too short.
Base URL issues: If the base URL is not set correctly in Playwright config, navigation may fail.
Test logic errors: Conditional skips may be misconfigured, causing tests to be skipped unintentionally.

Tip:
Always check the Playwright HTML report and console output for details if a test fails or is skipped unexpectedly.
*/