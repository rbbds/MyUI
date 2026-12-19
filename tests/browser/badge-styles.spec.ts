import { expect, test } from '@playwright/test';

const css = (page: import('@playwright/test').Page, sel: string, prop: string) => page.locator(sel).evaluate((el, p) => getComputedStyle(el).getPropertyValue(p), prop);

test('Badge styles: solid fills, outline has no fill, default unchanged', async ({ page }) => {
  await page.goto('/?s=badge-styles');
  await expect(page.locator('#bs')).toHaveClass(/rb-badge--solid/);
  await expect(page.locator('#bd')).not.toHaveClass(/rb-badge--(solid|outline)/);
  const alpha = (c: string) => Number((c.match(/rgba\([^)]*,\s*([\d.]+)\)/) || [, '1'])[1]);
  expect(alpha(await css(page, '#bo', 'background-color'))).toBe(0);
  expect(await css(page, '#bs', 'background-color')).not.toBe(await css(page, '#bd', 'background-color'));
  expect(await css(page, '#bo', 'border-top-color')).not.toBe(await css(page, '#bd', 'border-top-color'));
});
