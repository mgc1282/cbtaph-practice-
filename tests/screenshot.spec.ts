import { test, expect } from '@playwright/test';

test.describe('Login test with screenshots @smoke', () => {

  test.beforeEach(async ({ page }) => {
    console.log('Run beforeEach: Navigating to Sauce Demo and logging in');
    await page.goto('https://www.saucedemo.com/');
    await page.locator('[data-test="username"]').fill('standard_user');
    await page.locator('[data-test="password"]').fill('secret_sauce');
    await page.locator('[data-test="login-button"]').click();
    await page.waitForURL('**/inventory.html');
  });

  test('Should verify Swag Labs logo is visible', async ({ page }) => {
    await expect(page.getByText('Swag Labs')).toBeVisible();
  });

  test('Should take a screenshot of the inventory page after login', async ({ page }) => {
    await page.screenshot({ path: 'screenshots/inventory-page.png', fullPage: true });
  });

});


// test('Should be unable to login with invalid credentials and take a screenshot', async ({ page }) => {
//   await page.goto('https://www.saucedemo.com/');

//   await page.locator('[data-test="username"]').fill('standard_user');
//   await expect(page.locator('[data-test="username"]')).toHaveValue('standard_user');

//   await page.locator('[data-test="password"]').fill('secret_sacue'); // intentionally wrong
//   await expect(page.locator('[data-test="password"]')).toHaveValue('secret_sacue');

//   await page.locator('[data-test="login-button"]').click();

//   await expect(page.locator('[data-test="error"]')).toContainText(
//     'Epic sadface: Username and password do not match any user in this service'
//   );
//   await expect(page.locator('[data-test="error"]')).toBeVisible();

//   await page.screenshot({ path: 'screenshots/login-error.png', fullPage: true });
// });
