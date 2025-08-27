import type { TestInfo } from '@playwright/test';
// Imports the TestInfo type from Playwright for typing the test information object.

export async function attachedScreenshot(loginPage: any, fileName: string, testInfo: TestInfo) {
// Defines an async helper function to take a screenshot and attach it to the test report.
// Accepts a loginPage (or Page object), a filename, and Playwright's testInfo object.

    // If loginPage has a 'page' property, use it; otherwise, assume it's a Page
    const page = loginPage.page ? loginPage.page : loginPage;
    // Checks if loginPage has a 'page' property (for Page Object Model), otherwise uses loginPage directly.

    const screenshot = await page.screenshot({ path: fileName, fullPage: true });
    // Takes a full-page screenshot and saves it to the specified file.

    await testInfo.attach(fileName, { body: screenshot, contentType: 'image/png' });
    // Attaches the screenshot to the Playwright test report for later review.
}
// Helpers.ts is a utility module meant to contain reusable helper functions for your tests.
// In your case, it should export an attachedScreenshot function, which takes a page object 
// (or your LoginPage instance) and a filename, captures a screenshot, and attaches it to the test report.
// It should contain reusable functions like attachedScreenshot to keep your test code clean and DRY.

/*
**  Common Errors

Incorrect object passed:
If loginPage does not have a .page property and is not a Playwright Page object, page.screenshot() will fail.

Invalid filename or path:
If fileName is invalid or the directory does not exist, the screenshot will not be saved.

Missing or incorrect testInfo:
If testInfo is not passed or is not the correct object, testInfo.attach() will fail.

Permission issues:
If the test runner does not have write permissions to the target directory, screenshot saving will fail.

Large screenshots:
Full-page screenshots on very long pages may cause memory or timeout issues.

Tip:
Always check that you pass the correct objects and valid paths. Review Playwright’s HTML report and console output for details if a test fails or the screenshot is missing.
*/