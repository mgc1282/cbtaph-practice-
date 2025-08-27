import { test as base, request } from '@playwright/test';
// Imports Playwright's 'test' function (renamed to 'base') and 'request' for API testing.

import { LoginPage } from '../pages/LoginPage'; 
// Imports the LoginPage class from your Page Object Model.

type MyFixtures = {
  loginPage: LoginPage;     
}
// Defines a TypeScript type for your custom fixtures, here just 'loginPage'.

export const test = base.extend<MyFixtures>({
    loginPage: async ({ page }, use) => {
        await use(new LoginPage(page));
    },
});
// Extends Playwright's test with a custom fixture 'loginPage'.
// For each test, it creates a new LoginPage instance using the Playwright 'page' and makes it available as a fixture.

export { expect } from '@playwright/test';
// Re-exports Playwright's 'expect' assertion utility for use in your tests.

/*
** This file sets up a custom test environment with a reusable loginPage fixture, 
making your tests cleaner and more modular. You can now import test and expect from base.ts 
in your test files to use the fixture.

Here are common errors when using this base.ts fixture setup:

Incorrect Import Path:
The import path for LoginPage is wrong (../pages/LoginPage), or the file/class does not exist.

LoginPage Constructor Issues:
The LoginPage class expects a Page object, but the constructor signature does not match.

TypeScript Type Errors:
The MyFixtures type does not match the actual fixture implementation, causing type errors.

Fixture Not Used in Tests:
Tests do not import test from base.ts, so the loginPage fixture is unavailable.

Playwright Version Mismatch:
Using an older Playwright version that does not support .extend or fixture syntax.

Missing Export:
Forgetting to export expect or test, causing import errors in test files.


Tip:
Always check import paths, ensure your Page Object matches the expected constructor, and use the custom test from base.ts in your test files.
*/