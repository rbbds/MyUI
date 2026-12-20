import { expect, test } from '@playwright/test';

test('align center: Card and vertical Feature item center their text; horizontal stays left', async ({ page }) => {
  await page.goto('/?s=align-center');
  await expect(page.locator('#cc')).toHaveClass(/rb-card--center/);
  expect(await page.locator('#cc .rb-card__title').evaluate((el) => getComputedStyle(el).textAlign)).toBe('center');
  await expect(page.locator('#fc')).toHaveClass(/rb-feature--center/);
  await expect(page.locator('#fh')).not.toHaveClass(/rb-feature--center/);
});
