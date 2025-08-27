import { test, expect } from '@playwright/test';
// Imports Playwright's test runner and assertion library.

test.beforeEach(async ({ page }) => {
    await page.goto('https://parabank.parasoft.com/parabank/index.htm');
    // Navigates to the Parabank home page before each test.

    await page.getByRole('link', { name: 'Admin Page' }).click();
    // Clicks the "Admin Page" link.

    await page.getByRole('button', { name: 'Clean' }).click();
    // Clicks the "Clean" button to reset the database (ensures a clean state for registration).
});
// Common errors: "Admin Page" or "Clean" button not found, page not loaded, admin actions restricted.

test('Verify that user is able to register account', async ({ page }) => {
    const username = `user_${Date.now()}`;
    // Generates a unique username using the current timestamp.

    await page.goto('https://parabank.parasoft.com/parabank/index.htm');
    // Navigates to the Parabank home page.

    await page.getByRole('link', { name: 'Register' }).click();
    // Clicks the "Register" link to go to the registration page.

    await page.locator('[id="customer.firstName"]').fill('Marianne');
    // Fills in the first name field.

    await page.locator('[id="customer.lastName"]').fill('Cecilio');
    // Fills in the last name field.

    await page.locator('[id="customer.address.street"]').fill('111');
    // Fills in the street address field.

    await page.locator('[id="customer.address.city"]').fill('Pasig City');
    // Fills in the city field.

    await page.locator('[id="customer.address.state"]').fill('NCR');
    // Fills in the state field.

    await page.locator('[id="customer.address.zipCode"]').fill('1611');
    // Fills in the zip code field.

    await page.locator('[id="customer.phoneNumber"]').fill('0123456789');
    // Fills in the phone number field.

    await page.locator('[id="customer.ssn"]').fill('1234');
    // Fills in the SSN field.

    await page.locator('[id="customer.username"]').fill(username);
    // Fills in the username field with the unique username.

    await page.locator('[id="customer.password"]').fill('test');
    // Fills in the password field.

    await page.locator('#repeatedPassword').fill('test');
    // Fills in the repeated password field.

    await page.getByRole('button', { name: 'Register' }).click();
    // Clicks the "Register" button to submit the form.

    await expect(page.locator('h1.title')).toContainText(`Welcome ${username}`);
    // Asserts that the welcome message contains the new username.
});
// Common errors: 
// - Any field selector changes or typos.
// - "Register" link or button not found.
// - Username already exists (should be unique).
// - Page not loaded or slow response.
// - Welcome message selector or text changes.
// - Database not cleaned properly, causing registration to fail.
// - Selector mismatch: If any field, link, or button selector changes, actions will fail.
// - Page not loaded: If navigation fails or the page is slow, actions/assertions may fail.
// - Admin actions restricted: If the "Admin Page" or "Clean" button is not accessible, the test cannot reset the database.
// - Username collision: If the username is not unique, registration will fail.
// - Welcome message changes: If the welcome message format or selector changes, the final assertion will fail.
// - Form validation errors: If required fields are missing or invalid, registration will not succeed.
// - Tip:
// Always check selector accuracy, ensure the database is cleaned, and review Playwright’s HTML report and console output for details if a test fails.