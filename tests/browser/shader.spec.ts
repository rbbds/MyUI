import { expect, test } from '@playwright/test';

type P = import('@playwright/test').Page;
const canvasHidden = (page: P, sel: string) => page.locator(sel + ' canvas').evaluate((c: HTMLCanvasElement) => c.hidden);
const hasGL = (page: P) => page.evaluate(() => !!document.createElement('canvas').getContext('webgl2'));

test.describe('Shader effects', () => {
  test('without WebGL2 the still gradient stays and the content works', async ({ page }) => {
    await page.addInitScript(() => { const orig = HTMLCanvasElement.prototype.getContext; HTMLCanvasElement.prototype.getContext = function (this: HTMLCanvasElement, type: string, ...rest: unknown[]) { return type === 'webgl2' ? null : (orig as (...a: unknown[]) => unknown).call(this, type, ...rest); } as typeof orig; });
    await page.goto('/?s=shader');
    expect(await canvasHidden(page, '.rb-shader-bg')).toBe(true);
    expect(await page.locator('.rb-shader-bg').evaluate((el) => getComputedStyle(el).backgroundImage)).toContain('radial-gradient');
    await page.getByRole('button', { name: 'Click me' }).click();
    await page.hover('.rb-shader-image');
    expect(await canvasHidden(page, '.rb-shader-image')).toBe(true);
    await expect(page.getByRole('img', { name: 'A pattern' })).toBeVisible();
  });

  test('the canvas is decoration: hidden from assistive technology and it takes no clicks', async ({ page }) => {
    await page.goto('/?s=shader');
    await expect(page.locator('.rb-shader-bg canvas')).toHaveAttribute('aria-hidden', 'true');
    expect(await page.locator('.rb-shader-bg canvas').evaluate((c) => getComputedStyle(c).pointerEvents)).toBe('none');
    await page.getByRole('button', { name: 'Click me' }).click();
  });

  test('data-motion="none": no shader at all', async ({ page }) => {
    await page.goto('/?s=shader-none');
    expect(await canvasHidden(page, '.rb-shader-bg')).toBe(true);
    await page.hover('.rb-shader-image');
    expect(await canvasHidden(page, '.rb-shader-image')).toBe(true);
  });

  test('with WebGL2: the background draws, moves with full motion and stands still with reduced motion', async ({ page }) => {
    await page.goto('/?s=shader');
    test.skip(!(await hasGL(page)), 'This browser has no WebGL2 here');
    expect(await canvasHidden(page, '.rb-shader-bg')).toBe(false);
    const frames = () => page.evaluate(async () => { let n = 0; const orig = WebGL2RenderingContext.prototype.drawArrays; WebGL2RenderingContext.prototype.drawArrays = function (...a) { n++; return orig.apply(this, a as [number, number, number]); }; await new Promise((r) => setTimeout(r, 500)); WebGL2RenderingContext.prototype.drawArrays = orig; return n; });
    expect(await frames()).toBeGreaterThan(3);
    await page.evaluate(() => document.documentElement.setAttribute('data-motion', 'reduced'));
    await page.waitForTimeout(100);
    expect(await frames()).toBeLessThanOrEqual(1);
    expect(await canvasHidden(page, '.rb-shader-bg')).toBe(false);
  });

  test('with WebGL2: the image effect starts on hover and the real image stays', async ({ page }) => {
    await page.goto('/?s=shader');
    test.skip(!(await hasGL(page)), 'This browser has no WebGL2 here');
    expect(await canvasHidden(page, '.rb-shader-image')).toBe(true);
    await page.hover('.rb-shader-image');
    await expect.poll(() => canvasHidden(page, '.rb-shader-image')).toBe(false);
    await expect(page.getByRole('img', { name: 'A pattern' })).toBeAttached();
  });

  test('background slot of Hero: the layer fills the hero, is hidden from assistive technology and the action works', async ({ page }) => {
    await page.goto('/?s=shader-hero');
    const hero = await page.locator('#hero').boundingBox();
    const layer = await page.locator('#hero .rb-section-background').boundingBox();
    expect(Math.round(layer!.height)).toBe(Math.round(hero!.height));
    expect(Math.round(layer!.width)).toBe(Math.round(hero!.width));
    await expect(page.locator('#hero .rb-section-background')).toHaveAttribute('aria-hidden', 'true');
    await page.getByRole('button', { name: 'Hero action' }).click();
    await expect(page.getByRole('heading', { name: 'Hero title' })).toBeVisible();
  });
});
