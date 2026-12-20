import { expect, test } from '@playwright/test';

const css = (page: import('@playwright/test').Page, sel: string, prop: string) => page.locator(sel).evaluate((el, p) => getComputedStyle(el).getPropertyValue(p), prop);

test.describe('Text and TextLink', () => {
  test('the element follows as, the look follows variant', async ({ page }) => {
    await page.goto('/?s=text');
    await expect(page.locator('#h')).toHaveJSProperty('tagName', 'H2');
    await expect(page.locator('#h')).toHaveClass(/rb-text--h4/);
    expect(await css(page, '#cap', 'color')).not.toBe(await css(page, '#p', 'color'));
  });

  test('a link in a sentence takes the size of the sentence and is underlined', async ({ page }) => {
    await page.goto('/?s=text');
    expect(await css(page, '#in', 'font-size')).toBe(await css(page, '#p', 'font-size'));
    expect(await css(page, '#in', 'text-decoration-line')).toBe('underline');
    expect(await css(page, '#sm', 'font-size')).not.toBe(await css(page, '#p', 'font-size'));
  });

  test('keyboard focus shows an outline', async ({ page }) => {
    await page.goto('/?s=text');
    await expect(page.locator('#in')).toBeVisible();
    await page.keyboard.press('Tab');
    await expect(page.locator('#in')).toBeFocused();
    expect(await css(page, '#in', 'outline-style')).toBe('solid');
  });

  test('external: new tab, safe rel, and a text for screen readers', async ({ page }) => {
    await page.goto('/?s=text');
    await expect(page.locator('#ext')).toHaveAttribute('target', '_blank');
    await expect(page.locator('#ext')).toHaveAttribute('rel', /noopener/);
    await expect(page.getByRole('link', { name: 'Example (opens in a new tab)' })).toBeVisible();
  });

  test('internal links use the LinkProvider', async ({ page }) => {
    await page.goto('/?s=text');
    await expect(page.locator('#routed')).toHaveAttribute('data-router', 'yes');
  });
});
