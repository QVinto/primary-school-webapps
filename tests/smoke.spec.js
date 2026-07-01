// @ts-check
'use strict';

const { test, expect } = require('@playwright/test');

test.describe('Malá násobilka — smoke testy', () => {
  test('stránka sa načíta bez console errorov', async ({ page }) => {
    const errors = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error') {
        errors.push(msg.text());
      }
    });
    page.on('pageerror', (err) => {
      errors.push(err.message);
    });

    await page.goto('/');

    await expect(page.locator('#playground')).toBeVisible();
    await expect(page.locator('.inner-number')).toHaveCount(12);
    expect(errors, `Console/page errory: ${errors.join('; ')}`).toEqual([]);
  });

  test('REGRESIA (Od === Do): appka sa nezacyklí a vykreslí výsledky', async ({ page }) => {
    // Explicitný ohraničený timeout — ak sa pôvodný nekonečný cyklus v
    // generateOuterNumbers() niekedy vráti, test spoľahlivo zlyhá na
    // timeoute namiesto toho, aby zamrzol celý CI beh navždy.
    test.setTimeout(15_000);

    await page.goto('/');

    await page.fill('#range-min', '5');
    await page.fill('#range-max', '5');
    await page.click('#apply-range');

    await expect(page.locator('#range-min')).toHaveValue('5');
    await expect(page.locator('#range-max')).toHaveValue('5');

    // Klik na číslo v (vnútornom) kruhu spustí generateOuterNumbers() s
    // jednoprvkovým rozsahom [5] — presne toto pred opravou zamrzlo appku
    // v nekonečnom `while (isAscending(shuffled))` cykle.
    await page.locator('.inner-number', { hasText: '5' }).click();

    await expect(page.locator('#center-number')).toHaveText('5', { timeout: 5000 });
    await expect(page.locator('#outer-circle .outer-number')).toHaveCount(1, { timeout: 5000 });
    await expect(page.locator('#outer-circle .outer-number')).toContainText('25'); // 5 × 5
    await expect(page.locator('#result-circle .result-number')).toHaveCount(1, { timeout: 5000 });
    await expect(page.locator('#result-circle .result-number')).toHaveText('25');
  });

  test('clamp: hodnota 9999 v poli "Do" sa oreže na 12', async ({ page }) => {
    await page.goto('/');

    await page.fill('#range-max', '9999');
    await page.click('#apply-range');

    await expect(page.locator('#range-max')).toHaveValue('12');
  });
});
