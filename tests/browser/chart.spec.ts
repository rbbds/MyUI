import { expect, test } from '@playwright/test';

test.describe('Chart: the numbers for screen readers and the picture', () => {
  test('a bar chart gives a table with the summary as caption and hides the picture', async ({ page }) => {
    await page.goto('/?s=chart');
    const bar = page.getByTestId('bar');
    const table = bar.getByRole('table', { name: 'Online grew, stores fell.' });
    await expect(table.getByRole('columnheader')).toHaveText(['Category', 'Online', 'In store']);
    await expect(table.getByRole('row', { name: 'Q2 80 20' })).toHaveCount(1);
    await expect(bar.locator('.rb-chart__plot')).toHaveAttribute('aria-hidden', 'true');
    await expect(bar.locator('.rb-chart__legend')).toHaveAttribute('aria-hidden', 'true');
    await expect(bar.getByRole('figure')).toContainText('Orders per quarter.');
  });
  test('bars have the height of their value and the color of their series', async ({ page }) => {
    await page.goto('/?s=chart');
    const bars = page.getByTestId('bar').locator('.rb-chart__bar');
    await expect(bars).toHaveCount(4);
    const area = (await page.getByTestId('bar').locator('.rb-chart__cols').boundingBox())!;
    const h = async (i: number) => (await bars.nth(i).boundingBox())!.height / area.height;
    expect(await h(0)).toBeCloseTo(0.6, 1);
    expect(await h(2)).toBeCloseTo(0.8, 1);
    expect(await h(3)).toBeCloseTo(0.2, 1);
    const c0 = await bars.nth(0).evaluate((e) => getComputedStyle(e).backgroundColor);
    const c1 = await bars.nth(1).evaluate((e) => getComputedStyle(e).backgroundColor);
    expect(c0).not.toBe(c1);
  });
  test('a donut gives values and shares', async ({ page }) => {
    await page.goto('/?s=chart');
    const donut = page.getByTestId('donut');
    await expect(donut.getByRole('table', { name: 'Three quarters are direct.' }).getByRole('row', { name: 'Direct 75 75%' })).toHaveCount(1);
    await expect(donut.locator('.rb-chart__total')).toHaveText('100');
  });
  test('progress is a meter with a readable value', async ({ page }) => {
    await page.goto('/?s=chart');
    const meter = page.getByTestId('progress').getByRole('meter', { name: 'Revenue against the target' });
    await expect(meter).toHaveAttribute('aria-valuenow', '34');
    await expect(meter).toHaveAttribute('aria-valuemax', '50');
    await expect(meter).toHaveAttribute('aria-valuetext', '€34k / €50k (68%)');
    const track = (await meter.boundingBox())!;
    const fill = (await meter.locator('.rb-chart__fill').boundingBox())!;
    expect(fill.width / track.width).toBeCloseTo(0.68, 2);
  });
});
