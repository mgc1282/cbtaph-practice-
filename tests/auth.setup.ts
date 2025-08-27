import { test as setup } from '@playwright/test';
// Imports Playwright's test function and renames it to 'setup' for clarity.

import { STORAGE_STATE } from '../playwright.config';
// Imports the STORAGE_STATE constant, which defines where to save the authentication state.

import { LoginPage } from '../pages/LoginPage';   
// Imports the LoginPage class from the correct path.

setup('Do Login', async ({ page }) => {
// Defines a setup test named 'Do Login'. The test receives a Playwright 'page' object.

    const loginPage = new LoginPage(page);
    // Instantiates LoginPage with the Playwright 'page' object.

    await loginPage.navigateTo();
    // Navigates to the login page.

    await loginPage.login(process.env.SAUCE_USERNAME!, process.env.SAUCE_PASSWORD!);
    // Performs login using username and password from environment variables.

    await loginPage.verifyLoginSuccess();
    // Verifies that login was successful.

    await page.context().storageState({ path: STORAGE_STATE });
    // Saves the browser's storage state (cookies, localStorage, etc.) to the specified file.
});
/*
** This script logs in to the application, verifies success, and saves the authentication state
** for use in other tests. It’s typically run before your main test suite to enable authenticated sessions.

Here are common errors when running this auth.setup.ts test:

Missing or Incorrect Environment Variables:
process.env.SAUCE_USERNAME or process.env.SAUCE_PASSWORD is undefined or incorrect, causing login to fail.
Solution: Ensure your .env file exists and is loaded, and the credentials are correct.

Incorrect Import Path:
LoginPage import path is wrong (../pages/LoginPage). If the file is not in pages, you’ll get a module not found error.

Selector Issues in LoginPage:
Locators in LoginPage do not match the actual page elements, causing fill/click actions to fail.

Navigation Issues:
navigateTo() does not go to the correct login page, or the page fails to load.

Login Failure:
Credentials are invalid, or the login page has changed, so verifyLoginSuccess() fails.

Storage State Path Problems:
STORAGE_STATE points to a directory that does not exist or is not writable.

Test Timeout:
The login process takes too long, causing the test to timeout.


Tip:
Check the Playwright HTML report and console output for specific error messages to diagnose the issue.
*/