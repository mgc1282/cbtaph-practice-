import { test, expect } from '@playwright/test';

test.describe('@regression Test 2 - Skipps/Only/Slow/Fixme', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto('/');
    });

    test('Conditional Skip Example', async ({ page }) => {
        const featureEnabled = false; // pretend a feature flag
        test.skip(!featureEnabled, 'Skipping because the feature flag is off');

        await expect(page).toHaveTitle('Automation Exercise');
    });

    // test.only('Local focus test (do not commit with .only)', async ({ page }) => {
    //     await expect(page.getByRole('link', { name: ' Home' })).toBeVisible();
    // });

    test('Slow test sample', async ({ page }, testInfo) => {
        testInfo.slow();
        // Simulate a slow operation
        await page.waitForTimeout(5000); // wait for 5 seconds
        // Check if the home link is visible
        await expect(page.getByRole('link', { name: ' Home' })).toBeVisible();
    });

    test.fixme('Known broken test until bug is fixed', async ({ page }) => {
        // This will be reported as skipped due to fixme
        await page.goto('/non-existent-page'); // This will fail
        // Expect an element that won't be found
        // await expect(page.locator('h2')).toBeVisible(); // This line will fail
        // But we mark it as fixme, so it won't fail the test suite
        await expect(page).toHaveTitle('Non-existent Page'); // This will fail
        // But we mark it as fixme, so it won't fail the test suite
    });
});


