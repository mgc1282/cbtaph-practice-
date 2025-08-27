import {test, expect } from '@playwright/test';
// Imports Playwright's test runner and assertion library.

test ('should show add to cart button', async ({ page }) => {
    await page.goto ('/inventory.html');
    // Navigates to the inventory page (relative to baseURL in config).

    await expect (page.locator('[data-test="shopping-cart-link"]')).toBeVisible();
    // Asserts that the shopping cart link is visible.
});
// Common errors: Wrong URL, missing selector, page not loaded, not authenticated.

test ('Swag Labs text should be visible', async ({ page }) => {
    await page.goto ('/inventory.html');
    // Navigates to the inventory page.

    await expect (page.locator("text=Swag Labs")).toBeVisible();
    // Asserts that the "Swag Labs" text is visible.
});
// Common errors: Text not present, selector typo, page not loaded, not authenticated.

test ("Should be able to add item - Back Pack & Bike Light to  Cart", async ({ page }) => {
    await page.goto ("/inventory.html");
    // Navigates to the inventory page.

    await page.locator ('[data-test="add-to-cart-sauce-labs-bike-light"]').click();
    // Clicks the "add to cart" button for Bike Light.

    await page.locator ('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    // Clicks the "add to cart" button for Backpack.

    await page.locator ('[data-test="shopping-cart-link"]').click();
    // Clicks the shopping cart link to view the cart.

    await expect (page.locator ('[data-test="item-0-title-link"]')).toHaveText(/Sauce Labs Bike Light/);
    // Asserts that the Bike Light item is in the cart.

    await expect (page.locator ('[data-test="item-4-title-link"]')).toHaveText(/Sauce Labs Backpack/);
    // Asserts that the Backpack item is in the cart.
});
// Common errors: Wrong selectors, items not added, cart not updated, timing issues, not authenticated.

test ("Should be able to add item to cart and view the cart page", async ({ page }) => {
    await page.goto ("/inventory.html");
    // Navigates to the inventory page.

    await page.locator ('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    // Adds Backpack to the cart.

    await page.locator ('[data-test="shopping-cart-link"]').click();
    // Opens the cart.

    await page.waitForURL("/cart.html");
    // Waits for the cart page to load.

    await expect (page.locator ('[data-test="cart-list"]')).toBeVisible();
    // Asserts that the cart list is visible.
});
// Common errors: Cart page not loaded, selector typo, item not added, not authenticated.

test ("Should be able to visit Empty Cart Page & Navigate to All Items", async ({ page }) => {
    await page.goto ("/cart.html"); 
    // Navigates directly to the cart page.

    await page.getByRole("button", { name: "Open Menu"}).click();
    // Opens the menu.

    await page.getByText("All Items").click();
    // Clicks "All Items" to return to inventory.

    await page.waitForURL ("/inventory.html");
    // Waits for the inventory page to load.
});
// Common errors: Menu button not found, "All Items" not clickable, navigation fails, not authenticated.

/*
**  Common Errors

Selectors not matching: If the page structure or data-test attributes change, locators will 
fail.

Page not loaded: If navigation fails or the page is slow, actions/assertions may fail.

Missing authentication: If /inventory.html requires login and storage state is not set, 
tests will fail.

Timing issues: Actions performed before elements are ready can cause failures.

Test data issues: Cart is not empty, items not present, or cart does not update as expected.


Tip:
Always check the Playwright HTML report and console output for details if a test fails. 
Make sure authentication is handled if required for these pages.
*/