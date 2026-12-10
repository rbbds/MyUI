import { expect, test } from '@playwright/test';

test.describe('Carousel: buttons, dots, keyboard and names', () => {
  test('has a name, named slides and a button that is off at the start', async ({ page }) => {
    await page.goto('/?s=carousel');
    const row = page.getByTestId('row');
    const region = row.getByRole('region', { name: 'Guides' });
    await expect(region).toHaveAttribute('aria-roledescription', 'carousel');
    await expect(row.getByRole('group', { name: '1 of 6' })).toHaveAttribute('aria-roledescription', 'slide');
    await expect(row.getByRole('button', { name: 'Previous slides' })).toHaveAttribute('aria-disabled', 'true');
    await expect(row.getByRole('button', { name: 'Next slides' })).not.toHaveAttribute('aria-disabled', 'true');
    await expect(row.getByRole('button', { name: /^Page \d of 3$/ })).toHaveCount(3);
    await expect(row.getByRole('button', { name: 'Page 1 of 3' })).toHaveAttribute('aria-current', 'true');
    // Nothing is announced before the user moves the carousel.
    await expect(row.locator('[aria-live]')).toBeEmpty();
  });
  test('next moves one page, announces it and keeps the focus at the end', async ({ page }) => {
    await page.goto('/?s=carousel');
    const row = page.getByTestId('row');
    const next = row.getByRole('button', { name: 'Next slides' });
    await next.click();
    await expect(row.getByRole('button', { name: 'Page 2 of 3' })).toHaveAttribute('aria-current', 'true');
    await expect(row.locator('[aria-live]')).toHaveText('Page 2 of 3');
    await expect(row.getByRole('button', { name: 'Previous slides' })).not.toHaveAttribute('aria-disabled', 'true');
    await next.click();
    await expect(row.getByRole('button', { name: 'Page 3 of 3' })).toHaveAttribute('aria-current', 'true');
    await expect(next).toHaveAttribute('aria-disabled', 'true');
    await expect(next).toBeFocused();
    await row.getByRole('button', { name: 'Previous slides' }).click();
    await expect(row.getByRole('button', { name: 'Page 2 of 3' })).toHaveAttribute('aria-current', 'true');
  });
  test('a dot goes to its page', async ({ page }) => {
    await page.goto('/?s=carousel');
    const row = page.getByTestId('row');
    await row.getByRole('button', { name: 'Page 3 of 3' }).click();
    await expect(row.getByRole('button', { name: 'Next slides' })).toHaveAttribute('aria-disabled', 'true');
    await expect(row.getByRole('link', { name: 'Link 6' })).toBeInViewport();
    await row.getByRole('button', { name: 'Page 1 of 3' }).click();
    await expect(row.getByRole('button', { name: 'Previous slides' })).toHaveAttribute('aria-disabled', 'true');
  });
  test('the row is a tab stop and scrolls with the arrow keys', async ({ page }) => {
    await page.goto('/?s=carousel');
    const row = page.getByTestId('row');
    const track = row.getByRole('group', { name: 'Slides' });
    await expect(track).toHaveAttribute('tabindex', '0');
    await track.focus();
    await expect(track).toBeFocused();
    await page.keyboard.press('ArrowRight');
    await expect(row.getByRole('button', { name: 'Page 2 of 3' })).toHaveAttribute('aria-current', 'true');
    await page.keyboard.press('End');
    await expect(row.getByRole('button', { name: 'Page 3 of 3' })).toHaveAttribute('aria-current', 'true');
    await page.keyboard.press('ArrowLeft');
    await expect(row.getByRole('button', { name: 'Page 2 of 3' })).toHaveAttribute('aria-current', 'true');
    await page.keyboard.press('Home');
    await expect(row.getByRole('button', { name: 'Previous slides' })).toHaveAttribute('aria-disabled', 'true');
  });
  test('a dot is at least 24 by 24 px', async ({ page }) => {
    await page.goto('/?s=carousel');
    const box = await page.getByTestId('row').getByRole('button', { name: 'Page 2 of 3' }).boundingBox();
    expect(box!.width).toBeGreaterThanOrEqual(24);
    expect(box!.height).toBeGreaterThanOrEqual(24);
  });
  test('without overflow there are no buttons, no dots and no tab stop', async ({ page }) => {
    await page.goto('/?s=carousel');
    const few = page.getByTestId('few');
    await expect(few.getByRole('region', { name: 'Short' })).toBeVisible();
    await expect(few.getByRole('button')).toHaveCount(0);
    await expect(few.getByRole('group', { name: 'Slides' })).not.toHaveAttribute('tabindex', /.*/);
  });
  test('the counter shows the page and is not read twice', async ({ page }) => {
    await page.goto('/?s=carousel');
    const c = page.getByTestId('counter');
    await expect(c.locator('.rb-carousel__counter')).toHaveText('1 / 3');
    await expect(c.locator('.rb-carousel__counter')).toHaveAttribute('aria-hidden', 'true');
    await c.getByRole('button', { name: 'Next slides' }).click();
    await expect(c.locator('.rb-carousel__counter')).toHaveText('2 / 3');
  });
  test('with more than 6 pages the dots become a counter', async ({ page }) => {
    await page.goto('/?s=carousel-many');
    await expect(page.locator('.rb-carousel__counter')).toHaveText('1 / 8');
    await expect(page.getByRole('button', { name: /^Page/ })).toHaveCount(0);
  });
  test('Dutch texts come from the locale', async ({ page }) => {
    await page.goto('/?s=carousel-nl');
    await expect(page.getByRole('region', { name: 'Gidsen' })).toHaveAttribute('aria-roledescription', 'carrousel');
    await expect(page.getByRole('button', { name: "Volgende dia's" })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Pagina 1 van 3' })).toHaveAttribute('aria-current', 'true');
  });
  test('the title is a section header: heading, with the buttons as its actions', async ({ page }) => {
    await page.goto('/?s=carousel');
    const carousel = page.getByRole('region', { name: 'Guides' });
    const header = carousel.locator('.rb-section-header');
    await expect(header.getByRole('heading', { level: 2, name: 'Guides' })).toBeVisible();
    await expect(header.locator('.rb-section-header__actions').getByRole('button')).toHaveCount(2);
    const h = (await header.getByRole('heading').boundingBox())!;
    const b = (await header.getByRole('button', { name: 'Next slides' }).boundingBox())!;
    expect(Math.abs((h.y + h.height / 2) - (b.y + b.height / 2))).toBeLessThanOrEqual(2);
  });
});
