import { test, expect } from '@playwright/test';
// Imports Playwright's test runner and assertion library.

test('Advanced Assertion - Sauce Demo', async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');
    // Navigates to the Sauce Demo login page.

    await expect(page).toHaveURL('https://www.saucedemo.com/');
    // Asserts the current URL is correct.

    await page.fill('[data-test="username"]', 'standard_user');
    // Fills in the username field.

    await page.fill('[data-test="password"]', 'secret_sauce');
    // Fills in the password field.

    await page.click('[data-test="login-button"]');
    // Clicks the login button.

    await page.waitForURL('**/inventory.html', { timeout: 10000 });
    // Waits for navigation to the inventory page after login.

    // test: auto-retrying assertion
    await expect(page.locator('.title')).toHaveText('Products', { timeout: 5000 });
    // Asserts the page title is "Products" with auto-retry (waits up to 5 seconds).

    // test: non-retrying assertion
    const titleText = await page.locator('.title').textContent();
    expect(titleText).toBe('Products'); // No auto-retry here
    // Gets the title text and asserts it is "Products" (fails immediately if not).

    // test: negating matcher
    await expect(page.locator('.title')).not.toHaveText('Non-existent Title');
    // Asserts the title does NOT have the text "Non-existent Title".

    // test: soft assertion
    await expect.soft(page.locator('.title')).toHaveText('Products');
    await expect.soft(page.locator('.title')).not.toHaveText('Non-existent Title');
    // Soft assertions: failures here won't fail the whole test immediately.

    // test: custom expect message
    const itemCount = await page.locator('.inventory_item').count();
    expect(itemCount, 'Expected at least 6 products on the page').toBeGreaterThanOrEqual(6);
    // Asserts there are at least 6 products, with a custom error message if not.
});
/*
**  Common Errors

Selector mismatch:
If [data-test="username"], [data-test="password"], [data-test="login-button"], .title, 
or .inventory_item selectors change, actions or assertions will fail.

Wrong credentials:
If the username or password is incorrect, login will fail and navigation to /inventory.html 
won’t happen.

Timeouts:
If the page loads slowly, waitForURL or auto-retrying assertions may timeout.

Text changes:
If the title text changes (e.g., "Products" becomes something else), assertions will fail.

Not enough products:
If there are fewer than 6 .inventory_item elements, the last assertion will fail.

Soft assertion misunderstanding:
Soft assertions log failures but don’t fail the test immediately; check the report for details.

Negating matcher misuse:
If the negated text actually appears, the test will fail.

Tip:
Always check selector accuracy, credentials, and expected page content. Review Playwright’s 
HTML report for details if a test fails.
*/