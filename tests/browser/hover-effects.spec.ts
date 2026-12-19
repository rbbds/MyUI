import { expect, test } from '@playwright/test';

type P = import('@playwright/test').Page;
const style = (page: P, sel: string, prop: string) => page.locator(sel).evaluate((el, p) => getComputedStyle(el).getPropertyValue(p), prop);
const settle = (page: P) => page.waitForTimeout(400);

test.describe('Card hover and focus', () => {
  test('shadow: one level up on hover, the title is underlined', async ({ page }) => {
    await page.goto('/?s=card-hover');
    const before = await style(page, '#h-shadow', 'box-shadow');
    await page.hover('#h-shadow'); await settle(page);
    expect(await style(page, '#h-shadow', 'box-shadow')).not.toBe(before);
    expect(await style(page, '#h-shadow .rb-card__title a', 'text-decoration-line')).toBe('underline');
    expect(await style(page, '#h-shadow', 'transform')).toBe('none');
  });

  test('lift: also moves up; not with reduced motion', async ({ page }) => {
    await page.goto('/?s=card-hover');
    await page.hover('#h-lift'); await settle(page);
    expect(await style(page, '#h-lift', 'transform')).toBe('matrix(1, 0, 0, 1, 0, -2)');
    await page.evaluate(() => document.documentElement.setAttribute('data-motion', 'reduced'));
    await page.mouse.move(0, 0); await page.hover('#h-lift'); await settle(page);
    expect(['none', 'matrix(1, 0, 0, 1, 0, 0)']).toContain(await style(page, '#h-lift', 'transform'));
  });

  test('none: no shadow change, only the underline', async ({ page }) => {
    await page.goto('/?s=card-hover');
    const before = await style(page, '#h-none', 'box-shadow');
    await page.hover('#h-none'); await settle(page);
    expect(await style(page, '#h-none', 'box-shadow')).toBe(before);
    expect(await style(page, '#h-none .rb-card__title a', 'text-decoration-line')).toBe('underline');
  });

  test('focus looks like hover, with the focus ring', async ({ page }) => {
    await page.goto('/?s=card-hover');
    await page.locator('#h-shadow .rb-card__title a').focus();
    await page.keyboard.press('Shift+Tab'); await page.keyboard.press('Tab');
    expect(await style(page, '#h-shadow .rb-card__title a', 'text-decoration-line')).toBe('underline');
    expect((await style(page, '#h-shadow', 'box-shadow')).split('inset').length).toBeGreaterThan(1);
  });

  test('zoom: the image grows inside its frame; not with the system setting', async ({ page }) => {
    await page.goto('/?s=card-hover');
    await page.hover('#h-zoom'); await settle(page);
    expect(await style(page, '#h-zoom .rb-card__media', 'transform')).toBe('matrix(1.04, 0, 0, 1.04, 0, 0)');
    expect(await style(page, '#h-zoom .rb-card__media-frame', 'overflow')).toBe('hidden');
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/?s=card-hover');
    await page.hover('#h-zoom'); await settle(page);
    expect(['none', 'matrix(1, 0, 0, 1, 0, 0)']).toContain(await style(page, '#h-zoom .rb-card__media', 'transform'));
  });

  test('a card without href has no hover effect', async ({ page }) => {
    await page.goto('/?s=card-hover');
    const before = await style(page, '#h-static', 'box-shadow');
    await page.hover('#h-static'); await settle(page);
    expect(await style(page, '#h-static', 'box-shadow')).toBe(before);
  });
});
