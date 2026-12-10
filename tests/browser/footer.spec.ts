import { expect, test } from '@playwright/test';

test.describe('Footer and Section header: landmarks, names and headings', () => {
  test('the large footer has two named navs, headings and a current link', async ({ page }) => {
    await page.goto('/?s=footer');
    const footer = page.getByRole('contentinfo');
    await expect(footer).toBeVisible();
    const nav = footer.getByRole('navigation', { name: 'Footer' });
    await expect(nav.getByRole('heading', { level: 2, name: 'Product' })).toBeVisible();
    await expect(nav.getByRole('link')).toHaveCount(3);
    await expect(nav.getByRole('link', { name: 'Pricing' })).toHaveAttribute('aria-current', 'page');
    await expect(nav.getByRole('link', { name: 'Features' })).not.toHaveAttribute('aria-current', /.*/);
    await expect(footer.getByRole('navigation', { name: 'Legal' }).getByRole('link', { name: 'Privacy' })).toHaveAttribute('href', '/privacy');
    await expect(footer.getByText('© 2026 Company')).toBeVisible();
  });
  test('a footer link is at least 24 px high and shows an underline on hover', async ({ page }) => {
    await page.goto('/?s=footer');
    const link = page.getByRole('link', { name: 'Features' });
    expect((await link.boundingBox())!.height).toBeGreaterThanOrEqual(24);
    await link.hover();
    await expect(link).toHaveCSS('text-decoration-line', 'underline');
  });
  test('without columns there is one nav with all links, named by the locale', async ({ page }) => {
    await page.goto('/?s=footer-simple');
    const footer = page.getByRole('contentinfo');
    await expect(footer.getByRole('navigation')).toHaveCount(1);
    await expect(footer.getByRole('navigation', { name: 'Voettekst' }).getByRole('link')).toHaveCount(2);
  });
  test('a section header names its section and keeps the chosen heading level', async ({ page }) => {
    await page.goto('/?s=section-header');
    const region = page.getByRole('region', { name: 'Recent orders' });
    await expect(region.getByRole('heading', { level: 3, name: 'Recent orders' })).toBeVisible();
    await expect(region.getByRole('button', { name: 'View all' })).toBeVisible();
  });
});
