import { expect, test } from '@playwright/test';

const shadow = (page: import('@playwright/test').Page, id: string) => page.locator('#' + id).evaluate((el) => getComputedStyle(el).boxShadow);
// The overlay is the last, inset layer of the box-shadow. Its alpha tells how much lighter the surface gets.
const overlayAlpha = (bs: string) => {
  const m = bs.match(/rgba\([^)]*,\s*([\d.]+)\)\s+0px\s+0px\s+0px\s+\d+px\s+inset|inset\s+0px\s+0px\s+0px\s+\d+px\s+rgba\([^)]*,\s*([\d.]+)\)/);
  return m ? Number(m[1] ?? m[2]) : null;
};

test.describe('Card elevation', () => {
  test('Light: a shadow per level, the overlay is transparent, none is flat', async ({ page }) => {
    await page.goto('/?s=card-elevation');
    expect(await shadow(page, 'c-none')).toBe('none');
    for (const k of ['sm', 'md', 'lg']) expect(overlayAlpha(await shadow(page, 'c-' + k))).toBe(0);
    expect(await shadow(page, 'c-md')).not.toBe(await shadow(page, 'c-sm'));
  });

  test('Dark: the overlay makes the surface lighter with each level', async ({ page }) => {
    await page.goto('/?s=card-elevation');
    // No transition, so the box-shadow switches at once; poll anyway, a slow CI runner may need a frame.
    await page.evaluate(() => { document.documentElement.setAttribute('data-motion', 'none'); document.documentElement.setAttribute('data-theme', 'dark'); });
    await expect.poll(async () => Promise.all(['sm', 'md', 'lg'].map(async (k) => overlayAlpha(await shadow(page, 'c-' + k)))), { timeout: 5000 }).toEqual([0.05, 0.08, 0.1]);
  });

  test('elevated still works and equals lg', async ({ page }) => {
    await page.goto('/?s=card-elevation');
    expect(await shadow(page, 'c-old')).toBe(await shadow(page, 'c-lg'));
  });
});
