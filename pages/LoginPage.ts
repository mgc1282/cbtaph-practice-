import { Page, Locator, expect } from '@playwright/test';
// Imports Playwright's Page, Locator, and expect assertion utilities.

export class LoginPage {
// Declares a class for the login page, following the Page Object Model pattern.

  //Locators
  public readonly usernameInput: Locator;
  public readonly passwordInput: Locator;
  public readonly loginButton: Locator;
  public readonly SwagLabsHeader: Locator;
  public readonly errorMessage: Locator;
  // Declares properties for each important element on the login page.


  
  constructor(public readonly page: Page) {
    // The constructor receives a Playwright Page object.
    this.usernameInput = page.locator('[data-test="username"]');
    this.passwordInput = page.locator('[data-test="password"]');
    this.loginButton = page.locator('[data-test="login-button"]');
    this.SwagLabsHeader = page.getByText('Swag Labs');
    this.errorMessage = page.locator('[data-test="error"]');
    // Initializes each locator using Playwright's locator API.
  }

  /**
   * Navigates to the login page
   */
  async navigateTo(): Promise<void> {
    await this.page.goto('/');
    await this.page.waitForLoadState('domcontentloaded'); 
    // Navigates to the base URL and waits for the DOM to load.
  }

  /** 
   * Performs login with the provided username and password.
   * @param username - The username to log in with.
   * @param password - The password to log in with.
   */
  async login(username: string, password: string): Promise<void> {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
    // Fills in the username and password, then clicks the login button.
  }

  /**
   * Verifies that the login was successful by checking the header.
   */
  async verifyLoginSuccess(): Promise<void> {
    // Optionally disables animations for stability (commented out).
    await expect(this.SwagLabsHeader).toBeVisible();
    await expect(this.SwagLabsHeader).toHaveText('Swag Labs');
    // Asserts that the header is visible and has the correct text.
  }

  /**
  * Verifies that the login error message is displayed and matches the expected message.
  * @param expectedErrorMessage - The expected error message.
  */
  async verifyLoginError(expectedErrorMessage: string): Promise<void> {
    await expect(this.errorMessage).toBeVisible();
    await expect(this.errorMessage).toHaveText(expectedErrorMessage);
    // Asserts that the error message is visible and matches the expected text.
  }

  /*Modular Page Object Model */
  async InputUsername(username: string): Promise<void> {
    await this.usernameInput.fill(username);
    // Fills in the username field.
  }
  async InputPassword(password: string): Promise<void> {
    await this.passwordInput.fill(password);
    // Fills in the password field.
  }
  async clickLogin(): Promise<void> {
    await this.loginButton.click();
    // Clicks the login button.
  }
}
/*
** This script uses the Page Object Model to encapsulate login page interactions, making your tests modular,
** readable, and maintainable. Each method represents a user action or assertion for the login page

Here are common errors when using this LoginPage class in your tests:

Incorrect Selector:
If the [data-test="username"], [data-test="password"], [data-test="login-button"], or other selectors 
change in the app, locators will fail.

Typo in Selector:
For example, page.locator('data-test="error"') should be page.locator('[data-test="error"]') (missing brackets).

Navigation Issues:
If navigateTo() does not go to the correct login page, subsequent actions will fail.

Missing or Invalid Credentials:
If username or password is undefined or incorrect, login will fail and error assertions may not match.

Timing Issues:
If the page or elements are not fully loaded before actions, fill or click may fail.

Assertion Failures:
If the header or error message text changes, verifyLoginSuccess() or verifyLoginError() will fail.

Not Using Await:
Forgetting to use await with async methods can cause unpredictable test behavior.

Tip:
Check selector accuracy, ensure credentials are set, and always use await with async methods. 
Review Playwright’s HTML report for details if a test fails.
*/