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
  test('on a wide screen the content stays within the container and is centered; the background runs full width', async ({ page }) => {
    await page.setViewportSize({ width: 1800, height: 800 });
    for (const s of ['footer', 'footer-simple']) {
      await page.goto('/?s=' + s);
      const outer = (await page.getByRole('contentinfo').boundingBox())!;
      const inner = (await page.locator('.rb-footer__inner').boundingBox())!;
      expect(outer.width).toBeGreaterThan(1700);
      expect(inner.width).toBe(1200);
      expect(Math.abs((inner.x - outer.x) - (outer.x + outer.width - inner.x - inner.width))).toBeLessThanOrEqual(1);
    }
    await page.setViewportSize({ width: 390, height: 800 });
    const o = (await page.getByRole('contentinfo').boundingBox())!;
    const i = (await page.locator('.rb-footer__inner').boundingBox())!;
    expect(i.width).toBe(o.width);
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
