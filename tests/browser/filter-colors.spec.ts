import { test, expect } from '@playwright/test';

test.describe('Filter group with color swatches', () => {
  test.beforeEach(async ({ page }) => { await page.goto('/?s=filter-colors'); });

  test('options with a swatch render as named checkboxes in a fieldset', async ({ page }) => {
    const group = page.getByRole('group', { name: 'Color' });
    await expect(group.getByRole('checkbox')).toHaveCount(3);
    await expect(group.getByRole('checkbox', { name: 'Navy 18' })).toBeChecked();
    await expect(group.getByRole('checkbox', { name: 'Pink' })).toBeDisabled();
    await expect(page.locator('.rb-filter__swatch-color').first()).toHaveCSS('background-color', 'rgb(31, 41, 55)');
  });

  test('toggles with the keyboard and updates the count', async ({ page }) => {
    const black = page.getByRole('checkbox', { name: 'Black' });
    await black.focus();
    await page.keyboard.press('Space');
    await expect(black).toBeChecked();
    await expect(page.getByRole('button', { name: /Color/ })).toContainText('(2)');
  });

  test('show all reveals the rest', async ({ page }) => {
    await page.getByRole('button', { name: 'Show all 4' }).click();
    await expect(page.getByRole('group', { name: 'Color' }).getByRole('checkbox')).toHaveCount(4);
  });

  test('options without a swatch keep the checkbox list', async ({ page }) => {
    await expect(page.locator('.rb-filter').nth(1).locator('.rb-filter__swatch')).toHaveCount(0);
    await expect(page.getByRole('checkbox', { name: 'Northlight' })).toBeVisible();
  });
});
