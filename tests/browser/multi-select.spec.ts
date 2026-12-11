import { expect, test } from '@playwright/test';

test.describe('Multi-select', () => {
  test.beforeEach(async ({ page }) => { await page.goto('/?s=multi-select'); });

  test('keyboard: choose several, the list stays open, tags appear and are announced', async ({ page }) => {
    const input = page.getByRole('combobox', { name: 'Skills' });
    await input.focus();
    await page.keyboard.press('ArrowDown');
    const list = page.getByRole('listbox', { name: 'Skills' });
    await expect(list).toBeVisible();
    await expect(list).toHaveAttribute('aria-multiselectable', 'true');
    await page.keyboard.press('Enter');
    await expect(list).toBeVisible();
    await expect(page.getByRole('option', { name: 'Design systems' })).toHaveAttribute('aria-selected', 'true');
    await expect(page.getByRole('status')).toHaveText('Design systems added.');
    await page.keyboard.press('ArrowDown');
    await page.keyboard.press('Enter');
    await expect(page.getByRole('button', { name: 'Remove Design systems' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Remove UX writing' })).toBeVisible();
    await expect(input).toBeFocused();
    await page.keyboard.press('Escape');
    await expect(list).toBeHidden();
  });

  test('search filters by keywords and clears after a choice; disabled options are skipped', async ({ page }) => {
    const input = page.getByRole('combobox', { name: 'Skills' });
    await input.fill('wcag');
    await expect(page.getByRole('option')).toHaveCount(1);
    await page.keyboard.press('Enter');
    await expect(input).toHaveValue('');
    await expect(page.getByRole('button', { name: 'Remove Accessibility' })).toBeVisible();
    await input.fill('cobol');
    await page.keyboard.press('Enter');
    await expect(page.getByRole('button', { name: 'Remove COBOL' })).toHaveCount(0);
  });

  test('Backspace removes the last tag, the remove button removes one, and focus goes back to the field', async ({ page }) => {
    const input = page.getByRole('combobox', { name: 'Skills' });
    await input.click();
    await page.getByRole('option', { name: 'Design systems' }).click();
    await page.getByRole('option', { name: 'Figma' }).click();
    await page.keyboard.press('Escape');
    await page.keyboard.press('Backspace');
    await expect(page.getByRole('button', { name: 'Remove Figma' })).toHaveCount(0);
    await expect(page.getByRole('status')).toHaveText('Figma removed.');
    await page.getByRole('button', { name: 'Remove Design systems' }).click();
    await expect(page.getByRole('button', { name: /Remove/ })).toHaveCount(0);
    await expect(input).toBeFocused();
  });

  test('required needs a choice, and the form gets one value per tag', async ({ page }) => {
    const input = page.getByRole('combobox', { name: 'Skills' });
    expect(await input.evaluate((e: HTMLInputElement) => e.validity.valid)).toBe(false);
    await input.click();
    await page.getByRole('option', { name: 'UX writing' }).click();
    await page.getByRole('option', { name: 'Figma' }).click();
    expect(await input.evaluate((e: HTMLInputElement) => e.validity.valid)).toBe(true);
    const values = await page.locator('input[type=hidden][name=skills]').evaluateAll((els) => els.map((e) => (e as HTMLInputElement).value));
    expect(values).toEqual(['ux', 'figma']);
  });

  test('tags wrap to a new line and the field grows', async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 800 });
    const input = page.getByRole('combobox', { name: 'Skills' });
    const control = page.locator('.rb-multiselect__control');
    const h0 = (await control.boundingBox())!.height;
    await input.click();
    await page.getByRole('option', { name: 'Figma' }).click();
    // One tag fits in the line: the field keeps its height.
    expect((await control.boundingBox())!.height).toBe(h0);
    for (const name of ['Design systems', 'UX writing', 'Accessibility']) await page.getByRole('option', { name }).click();
    await page.keyboard.press('Escape');
    expect((await control.boundingBox())!.height).toBeGreaterThan(h0);
  });
});
