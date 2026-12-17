import { expect, test } from '@playwright/test';

test.describe('Price breakdown', () => {
  test.beforeEach(async ({ page }) => { await page.goto('/?s=price-breakdown'); });

  test('a named region with the status, the assumptions, the lines and the totals', async ({ page }) => {
    const region = page.getByRole('region', { name: 'Price' });
    await expect(region).toContainText('Indicative price');
    await expect(region).toContainText('Based on 100 pieces.');
    await expect(region.getByRole('term')).toHaveCount(4);
    await expect(region).toContainText('€218.00');
    await expect(region).toContainText('€263.78 incl. VAT');
  });

  test('calculating keeps the layout in place and sets aria-busy; the result is read out', async ({ page }) => {
    const region = page.getByRole('region', { name: 'Price' });
    const before = await region.boundingBox();
    await page.getByRole('button', { name: 'Calculate' }).click();
    await expect(region).toHaveAttribute('aria-busy', 'true');
    await expect(region).toContainText('Calculating the price…');
    const during = await region.boundingBox();
    expect(Math.abs(during!.height - before!.height)).toBeLessThanOrEqual(1);
    await expect(page.getByRole('status')).toHaveText('');
    await page.getByRole('button', { name: 'Finish' }).click();
    await expect(page.getByRole('status')).toHaveText('Final price: €607.50');
    await expect(region).not.toHaveAttribute('aria-busy', 'true');
  });

  test('unavailable hides the amounts', async ({ page }) => {
    await page.getByRole('button', { name: 'Unavailable' }).click();
    const region = page.getByRole('region', { name: 'Price' });
    await expect(region).toContainText('No price for this combination');
    await expect(region).not.toContainText('€');
    await expect(page.getByRole('status')).toHaveText('No price for this combination');
  });
});
