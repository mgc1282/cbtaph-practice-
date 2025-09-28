import { Page, Locator, expect } from '@playwright/test';

export class LoginPage {
  //Locators
  public readonly usernameInput: Locator;
  public readonly passwordInput: Locator;
  public readonly loginButton: Locator;
  public readonly SwagLabsHeader: Locator;
  public readonly errorMessage: Locator;

  constructor(public readonly page: Page) {
    this.usernameInput = page.locator('[data-test="username"]');
    this.passwordInput = page.locator('[data-test="password"]');
    this.loginButton = page.locator('[data-test="login-button"]');
    this.SwagLabsHeader = page.getByText('Swag Labs');
    this.errorMessage = page.locator('[data-test="error"]');
  }

  async navigateTo(): Promise<void> {
    await this.page.goto('/');
    await this.page.waitForLoadState('domcontentloaded'); 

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
  }

  async verifyLoginSuccess(): Promise<void> {
    await expect(this.SwagLabsHeader).toBeVisible();
    await expect(this.SwagLabsHeader).toHaveText('Swag Labs');
  }

  /**
  * Verifies that the login error message is displayed and matches the expected message.
  * @param expectedErrorMessage - The expected error message.
  */
  async verifyLoginError(expectedErrorMessage: string): Promise<void> {
    await expect(this.errorMessage).toBeVisible();
    await expect(this.errorMessage).toHaveText(expectedErrorMessage);
  }

  /*Modular Page Object Model */
  async InputUsername(username: string): Promise<void> {
    await this.usernameInput.fill(username);
  }
  async InputPassword(password: string): Promise<void> {
    await this.passwordInput.fill(password);
  }
  async clickLogin(): Promise<void> {
    await this.loginButton.click();
  }
}