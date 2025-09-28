import type { TestInfo } from '@playwright/test';

export async function attachedScreenshot(loginPage: any, fileName: string, testInfo: TestInfo) {

    const page = loginPage.page ? loginPage.page : loginPage;

    const screenshot = await page.screenshot({ path: fileName, fullPage: true });

    await testInfo.attach(fileName, { body: screenshot, contentType: 'image/png' });
}