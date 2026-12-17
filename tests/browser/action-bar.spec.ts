import { expect, test } from '@playwright/test';

test.describe('Action bar', () => {
  test('fixed to the bottom of a small screen, with the label, hint, amount and action', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 700 });
    await page.goto('/?s=action-bar');
    const bar = page.getByRole('region', { name: 'Total and action' });
    await expect(bar).toContainText('Indicative total');
    await expect(bar).toContainText('choose a logo first');
    await expect(bar).toContainText('€218.00');
    const box = (await bar.boundingBox())!;
    expect(Math.round(box.y + box.height)).toBe(700);
    expect(box.width).toBe(390);
  });

  test('reserves its own height, so the last line of the page is not covered', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 700 });
    await page.goto('/?s=action-bar');
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    const bar = (await page.getByRole('region', { name: 'Total and action' }).boundingBox())!;
    const last = (await page.getByText('Last line of the page').boundingBox())!;
    expect(last.y + last.height).toBeLessThanOrEqual(bar.y + 1);
  });

  test('hidden on a wide screen', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto('/?s=action-bar');
    await expect(page.getByRole('region', { name: 'Total and action' })).toBeHidden();
  });

  test('calculating is busy and keeps the amount; unavailable shows no amount', async ({ page }) => {
    await page.goto('/?s=action-bar-states');
    const [calc, none] = [page.getByRole('region', { name: 'Total and action' }).first(), page.getByRole('region', { name: 'Total and action' }).last()];
    await expect(calc).toHaveAttribute('aria-busy', 'true');
    await expect(calc).toContainText('€218.00');
    await expect(none).toContainText('No price for this combination');
    await expect(none).not.toContainText('€');
  });
});
