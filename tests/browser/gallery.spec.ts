import { expect, test } from '@playwright/test';

test.describe('Product gallery: swipe, buttons and thumbnails stay in step', () => {
  const left = (page: import('@playwright/test').Page) => page.locator('.rb-gallery__track').evaluate((el) => Math.round(el.scrollLeft / el.clientWidth));
  test('scrolling the main image (swipe) updates the counter, the thumbnail and the image for screen readers', async ({ page }) => {
    await page.goto('/?s=gallery');
    const gallery = page.getByRole('region', { name: 'Images Wool sweater' });
    await expect(gallery.getByRole('img')).toHaveCount(1);
    await expect(gallery.getByRole('img', { name: 'View 1' })).toBeVisible();
    await page.locator('.rb-gallery__track').evaluate((el) => el.scrollTo({ left: el.clientWidth * 2 }));
    await expect(gallery.locator('.rb-gallery__counter')).toHaveText('3 / 4');
    await expect(gallery.getByRole('button', { name: 'Image 3 of 4: View 3' })).toHaveAttribute('aria-current', 'true');
    await expect(gallery.getByRole('img')).toHaveCount(1);
    await expect(gallery.getByRole('img', { name: 'View 3' })).toBeVisible();
  });
  test('next and previous scroll the row and loop around', async ({ page }) => {
    await page.goto('/?s=gallery');
    const gallery = page.getByRole('region', { name: 'Images Wool sweater' });
    await gallery.getByRole('button', { name: 'Next image' }).click();
    await expect(gallery.locator('.rb-gallery__counter')).toHaveText('2 / 4');
    await expect.poll(() => left(page)).toBe(1);
    await gallery.getByRole('button', { name: 'Previous image' }).click();
    await gallery.getByRole('button', { name: 'Previous image' }).click();
    await expect(gallery.locator('.rb-gallery__counter')).toHaveText('4 / 4');
    await expect.poll(() => left(page)).toBe(3);
    await gallery.getByRole('button', { name: 'Next image' }).click();
    await expect(gallery.locator('.rb-gallery__counter')).toHaveText('1 / 4');
    await expect.poll(() => left(page)).toBe(0);
  });
  test('a thumbnail and the arrow keys on the thumbnails move the main image', async ({ page }) => {
    await page.goto('/?s=gallery');
    const gallery = page.getByRole('region', { name: 'Images Wool sweater' });
    await gallery.getByRole('button', { name: 'Image 3 of 4: View 3' }).click();
    await expect.poll(() => left(page)).toBe(2);
    await page.keyboard.press('ArrowRight');
    await expect(gallery.getByRole('button', { name: 'Image 4 of 4: View 4' })).toBeFocused();
    await expect.poll(() => left(page)).toBe(3);
    await expect(gallery.locator('.rb-gallery__counter')).toHaveText('4 / 4');
    await page.keyboard.press('Home');
    await expect.poll(() => left(page)).toBe(0);
    await expect(gallery.locator('.rb-gallery__counter')).toHaveText('1 / 4');
  });
  test('the image stays in view when the gallery changes width', async ({ page }) => {
    await page.goto('/?s=gallery');
    await page.getByRole('button', { name: 'Image 3 of 4: View 3' }).click();
    await expect.poll(() => left(page)).toBe(2);
    await page.locator('.rb-gallery').evaluate((el) => { (el.parentElement as HTMLElement).style.width = '300px'; });
    await expect.poll(() => page.locator('.rb-gallery__track').evaluate((el) => Math.round(el.scrollLeft))).toBe(600);
    await expect(page.locator('.rb-gallery__counter')).toHaveText('3 / 4');
  });
  test('the main image is a tab stop with a name and a visible focus; arrow keys change the image', async ({ page }) => {
    await page.goto('/?s=gallery');
    const stage = page.getByRole('group', { name: 'Main image' });
    await stage.focus();
    await page.keyboard.press('ArrowRight');
    await expect(page.locator('.rb-gallery__counter')).toHaveText('2 / 4');
    await expect.poll(() => left(page)).toBe(1);
    await expect(stage).toBeFocused();
    await page.keyboard.press('End');
    await expect(page.locator('.rb-gallery__counter')).toHaveText('4 / 4');
    await page.keyboard.press('Tab');
    await page.keyboard.press('Shift+Tab');
    expect(await page.locator('.rb-gallery__stage').evaluate((el) => getComputedStyle(el, '::after').boxShadow)).toMatch(/inset/);
  });
});
