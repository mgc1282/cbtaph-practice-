import { test, expect } from '@playwright/test';
// Imports Playwright's test runner and assertion library.

test('Should show Pokemon data in table', async ({ page }) => {
    await page.goto('https://labs.testautomationph.com/table');
    // Navigates to the table page containing Pokemon data.

    // Get the first row of the table
    const firstRow = page.locator('[data-testid^="pokemon-row-"]').first();
    // Selects the first table row whose data-testid starts with "pokemon-row-".
    await firstRow.waitFor({ state: 'visible' });
    // Waits for the first row to be visible.
    await expect(firstRow).toBeVisible();
    // Asserts that the first row is visible.

    // Get the last row of the table
    const lastRow = page.locator('[data-testid^="pokemon-row-"]').last();
    // Selects the last table row.
    await lastRow.waitFor({ state: 'visible' });
    // Waits for the last row to be visible.
    await expect(lastRow).toBeVisible();
    // Asserts that the last row is visible.

    // Get the 10th row (nth (9th) because count starts from 0)
    // Chaining of Locators - tenthRow and cells variable
    const tenthRow = page.locator('[data-testid^="pokemon-row-"]').nth(9);
    // Selects the 10th row (index 9).
    await tenthRow.waitFor({ state: 'visible' });
    // Waits for the 10th row to be visible.
    await expect(tenthRow).toBeVisible();
    // Asserts that the 10th row is visible.
    const cells = await tenthRow.locator('td').allTextContents();
    // Gets all cell text contents from the 10th row.
    const formattedOutput = cells.join(' | ');
    // Joins the cell contents with a separator for display.
    console.log(`Tenth Row Data: ${formattedOutput}`);
    // Logs the 10th row's data.

    // Get the row with the text "Charizard"
    // Using filter to find the row with Charizard
    // and wait for it to be visible
    const charizardRow = page.locator('[data-testid^="pokemon-row-"]').filter({ hasText: 'Charizard' });
    // Selects the row containing the text "Charizard".
    await charizardRow.waitFor({ state: 'visible' });
    // Waits for the Charizard row to be visible.
    await expect(charizardRow).toBeVisible();
    // Asserts that the Charizard row is visible.
    const charizardCells = await charizardRow.locator('td').allTextContents();
    // Gets all cell text contents from the Charizard row.
    const charizardOutput = charizardCells.join(' | ');
    // Joins the cell contents for display.
    console.log(`Charizard Row Data: ${charizardOutput}`);
    // Logs the Charizard row's data.
   
    // Get the row count
    const rowCount = await page.locator('[data-testid^="pokemon-row-"]').count();
    // Counts the number of rows in the table.
    console.log('Row count:', rowCount);    
    expect(rowCount).toBeGreaterThanOrEqual(10); // Assuming there are at least 10 rows
    // Asserts that there are at least 10 rows in the table.

});
/*
** Common Errors

Selector mismatch:
If the table rows do not use data-testid^="pokemon-row-", locators will fail.

Not enough rows:
If there are fewer than 10 rows, nth(9) will fail or the assertion will fail.

Row not visible:
If the table or a row is hidden or not rendered, waitFor and expect(...).toBeVisible() will 
fail.

Text not found:
If "Charizard" is not present, the filter locator will not match any row, causing failures.

Slow page load:
If the page loads slowly, timeouts may occur before elements are visible.

Table structure changes:
If the table markup changes (e.g., no <td> cells), locator('td') will fail.

Console output confusion:
If running in CI, console.log output may not be visible unless captured.

Tip:
Always check selector accuracy, table structure, and ensure the page loads fully before 
running assertions. Review Playwright’s HTML report for details if a test fails.
*/