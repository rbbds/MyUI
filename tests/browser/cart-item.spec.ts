import { expect, test } from '@playwright/test';

test.describe('Cart item: configured product', () => {
  test('wide: details visible, no Details button, price note under the price', async ({ page }) => {
    await page.setViewportSize({ width: 1024, height: 800 });
    await page.goto('/?s=cart-item-configured');
    await expect(page.locator('#spec')).toBeVisible();
    await expect(page.locator('#ci').getByRole('button', { name: 'Details' })).toBeHidden();
    await expect(page.locator('#ci').getByText('€2.45 per piece')).toBeVisible();
    await expect(page.locator('#ci').getByText('Delivered Thursday')).toBeVisible();
    await expect(page.locator('#edit')).toBeVisible();
  });

  test('narrow: details collapse behind a Details button with aria-expanded', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 800 });
    await page.goto('/?s=cart-item-configured');
    const btn = page.locator('#ci').getByRole('button', { name: 'Details' });
    await expect(page.locator('#spec')).toBeHidden();
    await expect(btn).toHaveAttribute('aria-expanded', 'false');
    await btn.click();
    await expect(btn).toHaveAttribute('aria-expanded', 'true');
    await expect(page.locator('#spec')).toBeVisible();
  });

  test('without the new props the markup stays the same', async ({ page }) => {
    await page.goto('/?s=cart-item-configured');
    const kids = await page.locator('#plain').evaluate((el) => Array.from(el.children).map((c) => c.className.split(' ')[0]));
    expect(kids).toEqual(['rb-cart-item__media', 'rb-cart-item__main', 'rb-price']);
    await expect(page.locator('#plain .rb-cart-item__extra, #plain .rb-cart-item__details')).toHaveCount(0);
  });
});
