import { test, expect } from '@playwright/test';

test.only('Should show Pokemon data in table', async ({ page }) => {
    await page.goto('https://labs.testautomationph.com/table');

    // Get the first row of the table
    const firstRow = page.locator('[data-testid^="pokemon-row-"]').first();
    await firstRow.waitFor({ state: 'visible' });
    await expect(firstRow).toBeVisible();

    //Get the last row of the table
    const lastRow = page.locator('[data-testid^="pokemon-row-"]').last();
    await lastRow.waitFor({ state: 'visible' });
    await expect(lastRow).toBeVisible();

    // Get the 10th row (nth (9th) because count starts from 0)
    // Chaining of Locators - tenthRow and cells variable
    const tenthRow = page.locator('[data-testid^="pokemon-row-"]').nth(9);
    await tenthRow.waitFor({ state: 'visible' });
    await expect(tenthRow).toBeVisible();
    const cells = await tenthRow.locator('td').allTextContents();
    const formattedOutput = cells.join(' | ');
    console.log(`Tenth Row Data: ${formattedOutput}`);

    // Get the row with the text "Charizard"
    // Using filter to find the row with Charizard
    // and wait for it to be visible
    const charizardRow = page.locator('[data-testid^="pokemon-row-"]').filter({ hasText: 'Charizard' });
    await charizardRow.waitFor({ state: 'visible' });
    await expect(charizardRow).toBeVisible();
    const charizardCells = await charizardRow.locator('td').allTextContents();
    const charizardOutput = charizardCells.join(' | ');
    console.log(`Charizard Row Data: ${charizardOutput}`);
   
    // Get the row count
    const rowCount = await page.locator('[data-testid^="pokemon-row-"]').count();
    console.log('Row count:', rowCount);    
    expect(rowCount).toBeGreaterThanOrEqual(10); // Assuming there are at least 10 rows

});