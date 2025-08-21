import { test } from '@playwright/test';
import { LoginPage } from '../../page/sauceLoginPage';
import * as dotenv from 'dotenv';
dotenv.config();

test('Login once and save storage state', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login(
        process.env.SAUCE_USERNAME || 'standard_user',
        process.env.SAUCE_PASSWORD || 'secret_sauce'
    );
    // Save the storage state after login
    await page.context().storageState({ path: '.auth/user.json' });
});
/**
 * This file sets up the authentication for the Saucedemo tests.
 * It logs in once and saves the storage state to be used in subsequent tests.
 * The credentials are loaded from environment variables for security.
 */