import { expect, test } from '@playwright/test';

test.describe('List', () => {
  test('a link row is one link named by its title and description', async ({ page }) => {
    await page.goto('/?s=list');
    await expect(page.getByRole('link', { name: /Account/ })).toHaveAttribute('href', '#account');
  });
  test('a control gets its name and description from the row', async ({ page }) => {
    await page.goto('/?s=list');
    const toggle = page.getByRole('switch', { name: 'Email' });
    await expect(toggle).toHaveAccessibleDescription('News and updates');
  });
  test('a selected button row is pressed, a disabled one cannot be used', async ({ page }) => {
    await page.goto('/?s=list');
    await expect(page.getByRole('button', { name: 'Deutsch' })).toHaveAttribute('aria-pressed', 'true');
    await expect(page.getByRole('button', { name: 'Español' })).toBeDisabled();
  });
  test('the list is a section named by its heading', async ({ page }) => {
    await page.goto('/?s=list');
    await expect(page.getByRole('region', { name: 'Settings' })).toBeVisible();
    await expect(page.getByRole('listitem')).toHaveCount(4);
  });
});
