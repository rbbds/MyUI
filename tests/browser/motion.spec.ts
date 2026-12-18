import { expect, test } from '@playwright/test';

const ms = (v: string) => (v.trim().endsWith('ms') ? parseFloat(v) : parseFloat(v) * 1000);
const knob = (page: import('@playwright/test').Page, id: string) =>
  page.locator(`#${id} .rb-toggle__knob`).evaluate((el) => getComputedStyle(el).transitionDuration.split(',')[0]);
const track = (page: import('@playwright/test').Page, id: string) =>
  page.locator(`#${id} .rb-toggle__track`).evaluate((el) => getComputedStyle(el).transitionDuration.split(',')[0]);

test.describe('data-motion', () => {
  test('full: movement and color use the motion tokens', async ({ page }) => {
    await page.goto('/?s=motion');
    expect(ms(await knob(page, 'full'))).toBe(150);
    expect(ms(await track(page, 'full'))).toBe(150);
  });

  test('reduced: nothing moves, color keeps its transition, the skeleton shine stops', async ({ page }) => {
    await page.goto('/?s=motion');
    expect(ms(await knob(page, 'reduced'))).toBeLessThan(1);
    expect(ms(await track(page, 'reduced'))).toBe(150);
    expect(await page.locator('#reduced .rb-skeleton').evaluate((el) => getComputedStyle(el).animationName)).toBe('none');
  });

  test('none: no transitions and no running animations', async ({ page }) => {
    await page.goto('/?s=motion');
    expect(ms(await knob(page, 'none'))).toBeLessThan(1);
    expect(ms(await track(page, 'none'))).toBeLessThan(1);
    expect(ms(await page.locator('#none .rb-spinner').evaluate((el) => getComputedStyle(el).animationDuration))).toBeLessThan(1);
  });

  test('the system setting wins over data-motion="full"', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/?s=motion');
    expect(ms(await knob(page, 'full'))).toBeLessThan(1);
    expect(ms(await track(page, 'full'))).toBeLessThan(1);
  });

  test('getMotionPreference follows data-motion on the root', async ({ page }) => {
    await page.goto('/?s=gallery');
    const behaviors = await page.evaluate(async () => {
      const seen: string[] = [];
      const orig = Element.prototype.scrollTo;
      Element.prototype.scrollTo = function (this: Element, ...args: unknown[]) { const o = args[0] as ScrollToOptions; if (o && typeof o === 'object') seen.push(String(o.behavior)); return (orig as (...a: unknown[]) => void).apply(this, args); } as typeof orig;
      const next = () => (document.querySelector('.rb-gallery button[aria-label*="ext"]') as HTMLButtonElement | null)?.click();
      next();
      document.documentElement.setAttribute('data-motion', 'reduced');
      next();
      return seen;
    });
    expect(behaviors[0]).toBe('smooth');
    expect(behaviors[behaviors.length - 1]).toBe('auto');
  });
});
