import { test, expect } from '@playwright/test';

test.describe('Example Visual Testing', () => {

    test('Products page screenshot comparison', async ({ page }) => {
        await page.goto('https://www.saucedemo.com/');
  
        await page.fill('[data-test="username"]', 'standard_user');
        await page.fill('[data-test="password"]', 'secret_sauce');
        await page.click('[data-test="login-button"]');

        await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');

        //  Take a screenshot of the Heading
        await expect(page.getByText('Swag Labs')).toBeVisible();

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