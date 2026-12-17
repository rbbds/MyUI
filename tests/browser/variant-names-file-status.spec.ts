import { expect, test } from '@playwright/test';

test.describe('Variant picker with names and reasons', () => {
  test.beforeEach(async ({ page }) => { await page.goto('/?s=variant-names'); });

  test('each colour shows its name; an unavailable one shows its reason and cannot be chosen', async ({ page }) => {
    const colour = page.getByRole('group', { name: /Colour/ });
    await expect(colour.getByText('Blue', { exact: true })).toBeVisible();
    await expect(colour.getByText('Sold out')).toBeVisible();
    await expect(colour.getByRole('radio', { name: /^Black.*not available/ })).toBeDisabled();
    await expect(colour.locator('label[title]')).toHaveCount(0);
  });

  test('the group is named by its legend', async ({ page }) => {
    await expect(page.getByRole('group', { name: 'Size' })).toBeVisible();
    await expect(page.getByRole('group', { name: 'Colour: Blue' })).toBeVisible();
  });

  test('without names, reasons are grouped in one line and in the name of each option', async ({ page }) => {
    const size = page.getByRole('group', { name: 'Size' });
    await expect(size.locator('.rb-variant__reasons')).toHaveText('XS and XXL: sold out');
    await expect(size.getByRole('radio', { name: /^XS.*not available: sold out$/ })).toBeDisabled();
  });
});

test.describe('File upload item check results', () => {
  test.beforeEach(async ({ page }) => { await page.goto('/?s=file-status'); });

  test('warning and unknown show a status line and no progress bar', async ({ page }) => {
    await expect(page.getByText('Low resolution', { exact: true })).toBeVisible();
    await expect(page.getByText('Checked by hand', { exact: true })).toBeVisible();
    await expect(page.getByText('Ready to print')).toBeVisible();
    await expect(page.getByRole('progressbar')).toHaveCount(0);
  });

  test('the status line has an icon and its own color per status', async ({ page }) => {
    const color = (t: string) => page.getByText(t, { exact: true }).evaluate((el) => getComputedStyle(el.parentElement!).color);
    const [w, u, c] = [await color('Low resolution'), await color('Checked by hand'), await color('Ready to print')];
    expect(new Set([w, u, c]).size).toBe(3);
    await expect(page.locator('.rb-file__status-icon')).toHaveCount(3);
  });
});

test('hideLabel: the label is not visible, the group keeps its name', async ({ page }) => {
  await page.goto('/?s=variant-hide-label');
  const group = page.getByRole('group', { name: /Colour/ });
  await expect(group).toBeVisible();
  const box = await page.locator('.rb-variant__legend').boundingBox();
  expect(box && box.width <= 1 && box.height <= 1).toBe(true);
  expect(await page.locator('.rb-variant__options, .rb-variant__named').first().evaluate((el) => el.getBoundingClientRect().top - (el.closest('fieldset') as HTMLElement).getBoundingClientRect().top)).toBeLessThan(2);
});
