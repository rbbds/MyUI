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
  test('area: a filled shape under the line; the picture stays hidden', async ({ page }) => {
    await page.goto('/?s=chart-2');
    const area = page.getByTestId('area');
    await expect(area.locator('polygon.rb-chart__fill-area')).toHaveCount(1);
    expect(Number(await area.locator('polygon').evaluate((e) => getComputedStyle(e).fillOpacity))).toBeCloseTo(0.16, 2);
    await expect(area.getByRole('table', { name: 'Visitors peaked in Q2.' }).getByRole('row', { name: 'Q2 60' })).toHaveCount(1);
    await expect(area.locator('.rb-chart__plot')).toHaveAttribute('aria-hidden', 'true');
  });
  test('stacked column: the column has the height of the total, series 1 at the bottom, a total in the table', async ({ page }) => {
    await page.goto('/?s=chart-2');
    const st = page.getByTestId('stacked');
    const cols = st.locator('.rb-chart__column');
    await expect(cols).toHaveCount(2);
    const plot = (await st.locator('.rb-chart__cols').boundingBox())!;
    const q2 = (await cols.nth(1).boundingBox())!;
    expect(q2.height / plot.height).toBeCloseTo(1, 1);
    const q1 = (await cols.nth(0).boundingBox())!;
    expect(q1.height / plot.height).toBeCloseTo(0.4, 1);
    const parts = cols.nth(1).locator('.rb-chart__part');
    const p1 = (await parts.nth(0).boundingBox())!, p2 = (await parts.nth(1).boundingBox())!;
    expect(p1.y).toBeGreaterThan(p2.y);
    await expect(st.getByRole('table', { name: 'Q2 doubled.' }).getByRole('row', { name: 'Q2 60 40 100' })).toHaveCount(1);
  });
  test('pie: no text in the middle, shares in the table', async ({ page }) => {
    await page.goto('/?s=chart-2');
    const pie = page.getByTestId('pie');
    await expect(pie.locator('.rb-chart__total')).toHaveCount(0);
    await expect(pie.getByRole('table', { name: 'Most orders are direct.' }).getByRole('row', { name: 'Direct 60 60%' })).toHaveCount(1);
  });
  test('metric card sparkline is a hidden picture that fills the width', async ({ page }) => {
    await page.goto('/?s=chart-2');
    const card = page.getByTestId('metric').getByRole('group', { name: 'Revenue' });
    const svg = card.locator('.rb-metric__sparkline');
    await expect(svg).toHaveAttribute('aria-hidden', 'true');
    const c = (await card.boundingBox())!, s = (await svg.boundingBox())!;
    expect(s.height).toBe(40);
    expect(s.width).toBeGreaterThan(c.width - 60);
  });
});
