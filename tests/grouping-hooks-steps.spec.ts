import { test, expect } from '@playwright/test';

test.describe('Test 1 - Grouping, Hooks, Steps, Annotations, Tagging', () => {

    test.beforeEach(async ({ page }) => {
        // Navigate to the base URL before each test
        await page.goto('https://automationexercise.com');
    });

    test('@smoke Verify home page title', async ({ page }) => {
        await test.step('Step 1: Assert title', async () => {
            await expect(page.getByRole('heading', { name: 'AutomationExercise' })).toBeVisible();
            await expect(page.locator('#slider-carousel')).toContainText('AutomationExercise');

        });
    });
    test('@regression Verify Home header', async ({ page }) => {
        await test.step('Step 2: Assert header is visible', async () => {
            await expect(page.locator('#header')).toContainText('Home');
        });
    });

test('@regression Verify footer text', async ({ page }) => {
    await expect(page.locator('footer')).toContainText('Copyright © 2021 All rights');
});
});

