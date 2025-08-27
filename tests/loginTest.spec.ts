import { test } from "../shared/base.ts";
// Imports the custom test object with fixtures (like loginPage) from your base file.

import { attachedScreenshot } from "../shared/helpers";
// Imports the attachedScreenshot helper function for taking and attaching screenshots to the report.

const LOGIN_SUCCESS_SCREENSHOT = 'login-success.png';
const LOGIN_FAILURE_SCREENSHOT = 'login-failure.png';
const LOGIN_ERROR_MESSAGE = "Epic sadface: Username and password do not match any user in this service";
// Defines constants for screenshot filenames and the expected error message.

test.describe("Login Test Suite", { tag: ["@Regression-Testing", "@Smoke-Testing", "@Sprint-1"] }, () => {
// Groups all login-related tests together and tags them for organization.

    test.beforeEach(async ({ loginPage }) => {
        await loginPage.navigateTo();
        // Navigates to the login page before each test using the Page Object Model.
    });

    test('Should successfully login', { tag: "@HappyPath" }, async ({ loginPage }, TestInfo) => {
        await test.step("Login with valid credentials", async () => {
            await loginPage.login(
                process.env.STANDARD_USER || 'standard_user',
                process.env.STANDARD_PASSWORD || 'secret_sauce'
            );
            // Logs in using environment variables or default credentials.
        });
        await test.step("Verify successful login", async () => {
            await loginPage.verifyLoginSuccess();
            // Verifies that login was successful.
        });
        await test.step("Take and attach screenshot", async () => {
            await attachedScreenshot(loginPage, LOGIN_SUCCESS_SCREENSHOT, TestInfo);
            // Takes a screenshot and attaches it to the test report.
        });
    });

    test("Test should unsuccesfully login", async ({ loginPage }, TestInfo) => {
        await test.step("Login with invalid credentials", async () => {
            await loginPage.login('invalid_user', 'invalid_password');
            // Attempts to login with invalid credentials.
        });
        await test.step("Verify error message", async () => {
            await loginPage.verifyLoginError(LOGIN_ERROR_MESSAGE);
            // Verifies that the correct error message is shown.
        });
        await test.step("Take and attach screenshot", async () => {
            await attachedScreenshot(loginPage, LOGIN_FAILURE_SCREENSHOT, TestInfo);
            // Takes a screenshot and attaches it to the test report.
        });
        await test.step("Take and attach screenshot", async () => {
            await attachedScreenshot(loginPage, LOGIN_FAILURE_SCREENSHOT, TestInfo);
            // (Duplicate step) Takes and attaches another screenshot.
        });
    });
});
// Common Errors
// 
// Incorrect import paths: If base.ts or helpers.ts are not in the expected location, imports will fail.
// Fixture not available: If loginPage fixture is not set up correctly in base.ts, tests will fail.
// Selector mismatch in LoginPage: If the selectors in your Page Object Model do not match the actual page, actions and assertions will fail.
// Environment variables missing: If process.env.STANDARD_USER or process.env.STANDARD_PASSWORD are not set, defaults are used; if those are wrong, login will fail.
// TestInfo not passed correctly: If TestInfo is not the Playwright test info object, screenshot attachment will fail.
// Screenshot path issues: If the path is invalid or not writable, screenshots will not be saved or attached.
// Duplicate screenshot step: Taking and attaching the same screenshot twice is redundant and may overwrite the file.
// Error message changes: If the error message text changes, the assertion will fail.
// Timing issues: If the page or elements are not fully loaded before actions, steps may fail.
// 
// Tip:
// Always check selector accuracy, fixture setup, and ensure environment variables are set. Review Playwright’s HTML report and console output for details if a test fails.