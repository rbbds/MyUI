import { expect, test } from '@playwright/test';

const style = (page: import('@playwright/test').Page, sel: string, prop: string) => page.locator(sel).evaluate((el, p) => getComputedStyle(el).getPropertyValue(p), prop);

test.describe('Field: success, read-only and horizontal', () => {
  test('success replaces the hint, is linked and shows a check icon', async ({ page }) => {
    await page.goto('/?s=field-states');
    await expect(page.locator('#ok-hint')).toHaveCount(0);
    await expect(page.locator('#ok')).toHaveAttribute('aria-describedby', 'ok-success');
    await expect(page.locator('#ok-success')).toHaveText('VAT number checked.');
    await expect(page.locator('#ok').locator('..').locator('.rb-control__status--success')).toHaveCount(1);
    expect(await page.locator('#ok').locator('..').evaluate((el) => el.className)).toContain('rb-control--success');
  });

  test('error wins over success', async ({ page }) => {
    await page.goto('/?s=field-states');
    await expect(page.locator('#both-success')).toHaveCount(0);
    await expect(page.locator('#both')).toHaveAttribute('aria-invalid', 'true');
    expect(await page.locator('#both').locator('..').evaluate((el) => el.className)).not.toContain('rb-control--success');
  });

  test('the success message appears as a status message', async ({ page }) => {
    await page.goto('/?s=field-states');
    await expect(page.locator('#live-success')).toHaveCount(0);
    await page.click('#check');
    await expect(page.locator('#live-success')).toHaveAttribute('role', 'status');
    await expect(page.locator('#live-success')).toHaveText('Code applied.');
  });

  test('read-only: no border colour or fill, padding kept, no required mark', async ({ page }) => {
    await page.goto('/?s=field-states');
    const control = '#ro >> xpath=..';
    const alpha = (c: string) => Number((c.match(/rgba\([^)]*,\s*([\d.]+)\)/) || [, '1'])[1]);
    expect(alpha(await style(page, control, 'background-color'))).toBe(0);
    expect(alpha(await style(page, control, 'border-top-color'))).toBe(0);
    expect(await style(page, control, 'box-shadow')).toBe('none');
    expect(parseFloat(await style(page, control, 'padding-left'))).toBeGreaterThan(0);
    await expect(page.locator('#ro-label .rb-field__required')).toHaveCount(0);
  });

  test('horizontal: label left on a wide form, on top on a narrow one', async ({ page }) => {
    await page.goto('/?s=field-states');
    const wideLabel = await page.locator('#h-label').boundingBox();
    const wideInput = await page.locator('#h').boundingBox();
    expect(wideLabel!.x + wideLabel!.width).toBeLessThanOrEqual(wideInput!.x);
    expect(Math.abs(wideLabel!.y - wideInput!.y)).toBeLessThan(8);
    const narrowLabel = await page.locator('#hn-label').boundingBox();
    const narrowInput = await page.locator('#hn').boundingBox();
    expect(narrowLabel!.y + narrowLabel!.height).toBeLessThanOrEqual(narrowInput!.y);
  });
});
