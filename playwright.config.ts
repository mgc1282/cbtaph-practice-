import { defineConfig, devices } from '@playwright/test';
// Imports Playwright's configuration helper and device descriptors.

import dotenv from 'dotenv';
import path from 'path';
// Imports dotenv for environment variables and path for file path utilities.

/**
 * Read environment variables from file.
 * https://github.com/motdotla/dotenv
 */
require ("dotenv").config({path: path.resolve(__dirname, "../.env")});
dotenv.config();
// Loads environment variables from the .env file located one level up from the config file.

export const STORAGE_STATE = path.join(__dirname, "./.auth/user.json");
// Defines the path for the storage state file used for authentication.

export default defineConfig({
// Exports the Playwright configuration object.

  testDir: './tests',
  // Sets the directory where test files are located.

  timeout: 60_000,
  // Sets the maximum time (in milliseconds) a test can run.

  fullyParallel: true,
  // Allows tests to run in parallel for faster execution.

  forbidOnly: !!process.env.CI,
  // Prevents accidental commits of test.only in CI environments.

  retries: process.env.CI ? 2 : 0,
  // Retries failed tests twice in CI, none locally.

  workers: process.env.CI ? 1 : undefined,
  // Limits to one worker in CI, unlimited locally.

  reporter: 'html',
  // Uses the HTML reporter for test results.

  use: {
    baseURL: 'http://localhost:3000/api/users/',
    // baseURL: 'https://www.saucedemo.com/',
    // Sets the base URL for page.goto('/') and similar actions.

    trace: 'on-first-retry',
    // Collects a trace only on the first retry of a failed test.

    navigationTimeout: 60000,
    // Sets a longer timeout for navigation actions.
  },

  projects: [
    {
      name: "setup",
      testMatch: "**/*.setup.ts",
    },
    // Defines a "setup" project for setup scripts (like authentication).
    {
      name: "e2e",
      dependencies: ["setup"],
      use: {
        storageState: STORAGE_STATE,
        ...devices["Desktop Chrome"],
        launchOptions: {
          args: ["--start-maximized"],
        },
      },
    },
    {
      name: "api",
      use: {
        storageState: STORAGE_STATE,
        ...devices["Desktop Chrome"],
        launchOptions: {
          args: ["--start-maximized"],
        },
      },
    },
    // Defines an "e2e" project that depends on "setup" and uses the saved storage state for authenticated tests.
    // It runs tests in Chrome, maximized window.
    // Other browser and device projects are commented out but can be enabled as needed.
  ],

  // webServer: {
  //   command: 'npm run start',
  //   url: 'http://localhost:3000',
  //   reuseExistingServer: !process.env.CI,
  // },
  // Optionally starts a local web server before running tests (commented out).
});
/*
** Here are common errors when using this playwright.config.ts for your tests:

Environment Variables Not Loaded:
.env file is missing, misnamed, or not in the expected location (../.env), so credentials like SAUCE_USERNAME and SAUCE_PASSWORD are undefined.

Incorrect STORAGE_STATE Path:
The .auth directory does not exist, so Playwright cannot save or load user.json.
Solution: Make sure .auth folder exists before running tests.

Project Dependency Issues:
The e2e project depends on setup. If setup fails or does not generate the storage state, e2e tests will run unauthenticated and fail.

Base URL Problems:
baseURL is incorrect or unreachable, causing navigation failures.

Test File Matching:
testMatch: "**.setup.ts" may not match your setup file if it’s named differently.

Device Configuration Errors:
If devices["Desktop Chrome"] is not available or misconfigured, browser launch may fail.

Reporter Issues:
If the HTML reporter cannot write to disk (permissions issue), reports won’t be generated.

Timeouts:
Navigation or test timeouts are too short for slow environments, causing tests to fail.

Parallel Execution Issues:
If tests are not designed for parallel execution, shared state may cause flaky failures.

Tip:
Check the Playwright HTML report and console output for specific error messages to diagnose issues.
*/