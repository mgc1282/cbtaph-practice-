import { Page, expect } from '@playwright/test';

export class LoginPage {
    constructor(private page: Page) { }

    async goto() {
        await this.page.goto('/'); //baseURL is set in playwright.config.ts
    }

    async login(username: string, password: string) {
        // Navigate to the login page
        await this.page.locator('[data-test="username"]').fill(username);
        await this.page.locator('[data-test="password"]').fill(password);
        await this.page.locator('[data-test="login-button"]').click();
        // Verify successful login by checking the URL
        await expect(this.page).toHaveURL('/inventory.html');
    }
};