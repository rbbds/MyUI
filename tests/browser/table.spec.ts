import { expect, test } from '@playwright/test';

test.describe('Table: header with a checkbox', () => {
  test('a select-all checkbox does not make the header row taller', async ({ page }) => {
    await page.goto('/?s=table-header-checkbox');
    const height = (id: string) => page.getByTestId(id).locator('thead tr').evaluate((el) => el.getBoundingClientRect().height);
    expect(await height('with')).toBe(await height('without'));
  });
  test('the checkbox is centred in the header cell', async ({ page }) => {
    await page.goto('/?s=table-header-checkbox');
    const th = await page.getByTestId('with').locator('th').first().boundingBox();
    const box = await page.getByTestId('with').locator('th .rb-check__control').boundingBox();
    expect(Math.abs((box!.y + box!.height / 2) - (th!.y + th!.height / 2))).toBeLessThanOrEqual(0.5);
  });
});
