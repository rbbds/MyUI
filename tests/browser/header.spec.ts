import { expect, test } from '@playwright/test';

// The mobile menu of Header (below 900px): a press on a link must close the panel.
test.describe('Header mobile menu', () => {
  test.use({ viewport: { width: 390, height: 800 } });

  const open = async (page: import('@playwright/test').Page) => {
    await page.goto('/?s=mega-menu');
    await page.getByRole('button', { name: 'Open menu' }).click();
    const menu = page.getByRole('dialog', { name: 'Menu' });
    await expect(menu).toBeVisible();
    return menu;
  };

  test('a press on a link closes the menu and follows the link', async ({ page }) => {
    const menu = await open(page);
    await menu.getByRole('link', { name: 'Pricing' }).click();
    await expect(menu).toBeHidden();
    await expect(page).toHaveURL(/#price$/);
    await expect(page.getByRole('button', { name: 'Open menu' })).toHaveAttribute('aria-expanded', 'false');
    // The page scrolls again.
    await expect(page.locator('html')).not.toHaveCSS('overflow', 'hidden');
  });

  test('a press on a link inside a subpage list closes the menu', async ({ page }) => {
    const menu = await open(page);
    await menu.getByRole('button', { name: 'Solutions' }).click();
    await menu.getByRole('link', { name: 'For teams' }).click();
    await expect(menu).toBeHidden();
    await expect(page).toHaveURL(/#t$/);
  });

  test('a press on an item with subpages only opens that item', async ({ page }) => {
    const menu = await open(page);
    const item = menu.getByRole('button', { name: 'Solutions' });
    await item.click();
    await expect(item).toHaveAttribute('aria-expanded', 'true');
    await expect(menu).toBeVisible();
  });
});
