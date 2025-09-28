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

    test('Slow test sample', async ({ page }, testInfo) => {
        testInfo.slow();

        await page.waitForTimeout(5000); // wait for 5 seconds
        await expect(page.getByRole('link', { name: ' Home' })).toBeVisible();
    });
 
    test.fixme('Known broken test until bug is fixed', async ({ page }) => {
        await page.goto('/non-existent-page'); // This will fail
   
        // await expect(page.locator('h2')).toBeVisible();    // Would fail because the element does not exist.

        await expect(page).toHaveTitle('Non-existent Page'); // This will fail
    });
});