import { test } from "../shared/base.ts";
import { attachedScreenshot } from "../shared/helpers";

const LOGIN_SUCCESS_SCREENSHOT = 'login-success.png';
const LOGIN_FAILURE_SCREENSHOT = 'login-failure.png';
const LOGIN_ERROR_MESSAGE = "Epic sadface: Username and password do not match any user in this service";

test.describe("Login Test Suite", 
{ tag: ["@Regression-Testing", "@Smoke-Testing", "@Sprint-1"] }, 
() => {

    test.beforeEach(async ({ loginPage }) => {
        await loginPage.navigateTo();
    });

    test('Should successfully login', 
    { tag: ["@HappyPath"] }, 
    async ({ loginPage }, TestInfo) => {

        await test.step("Login with valid credentials", async () => {
            await loginPage.login(
                process.env.STANDARD_USER || 'standard_user',
                process.env.STANDARD_PASSWORD || 'secret_sauce'
            );
        });
        await test.step("Verify successful login", async () => {
            await loginPage.verifyLoginSuccess();
        });
        await test.step("Take and attach screenshot", async () => {
            await attachedScreenshot(loginPage, LOGIN_SUCCESS_SCREENSHOT, TestInfo);
        });
    });

    test("Test should unsuccesfully login", async ({ loginPage }, TestInfo) => {
        await test.step("Login with invalid credentials", async () => {
            await loginPage.login('invalid_user', 'invalid_password');
        });
        await test.step("Verify error message", async () => {
            await loginPage.verifyLoginError(LOGIN_ERROR_MESSAGE);
        });
        await test.step("Take and attach screenshot", async () => {
            await attachedScreenshot(loginPage, LOGIN_FAILURE_SCREENSHOT, TestInfo);
        });
        await test.step("Take and attach screenshot", async () => {
            await attachedScreenshot(loginPage, LOGIN_FAILURE_SCREENSHOT, TestInfo);
        });
    });
});