import { test, expect } from '@playwright/test';

test.describe('Test 1 - Grouping, Hooks, Steps, Annotations, Tagging',
{ tag: [ '@Regression-Testing', '@Smoke-Testing']},    
    () => {

    test.beforeEach(async ({ page }) => {
        await page.goto('https://automationexercise.com');
    });

    test('Verify home page title', 
    { tag: "@Regression-Testing"},
    async ({ page }) => {

        await test.step('Step 1: Assert title', async () => {
            await expect(page.getByRole('heading', { name: 'AutomationExercise' })).toBeVisible();
            await expect(page.locator('#slider-carousel')).toContainText('AutomationExercise');
        });
    });

    test('Verify Home header', 
    { tag: '@Smoke-Testing'},   
    async ({ page }) => {
        await test.step('Step 2: Assert header is visible', async () => {
            await expect(page.locator('#header')).toContainText('Home');
        });
    });

    test('Verify footer text', async ({ page }) => {
        await expect(page.locator('footer')).toContainText('Copyright © 2021 All rights');
    });
});