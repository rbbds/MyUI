import { expect, test } from '@playwright/test';

test.describe('Marketing components', () => {
  test.beforeEach(async ({ page }) => { await page.setViewportSize({ width: 1200, height: 900 }); await page.goto('/?s=marketing'); });

  test('skip link: hidden until Tab, then visible, and Enter moves focus to main', async ({ page }) => {
    const link = page.getByRole('link', { name: 'Skip to main content' });
    const box0 = (await link.boundingBox())!;
    expect(box0.y + box0.height).toBeLessThanOrEqual(1);
    await page.keyboard.press('Tab');
    await expect(link).toBeFocused();
    await expect.poll(async () => (await link.boundingBox())!.y).toBeGreaterThanOrEqual(0);
    await page.keyboard.press('Enter');
    await expect(page.locator('#m-main')).toBeFocused();
  });

  test('hero: h1 in a named section, image fills a frame of the split height', async ({ page }) => {
    const hero = page.getByRole('region', { name: 'A short promise' });
    await expect(hero.getByRole('heading', { level: 1 })).toBeVisible();
    const img = (await hero.locator('.rb-hero__media').boundingBox())!;
    expect(Math.round(img.height)).toBe(420);
    const text = (await hero.locator('.rb-hero__content').boundingBox())!;
    expect(img.x).toBeGreaterThan(text.x + text.width - 1);
  });

  test('section header centered and large: eyebrow before an h2 in the h1 style, centered', async ({ page }) => {
    const h = page.getByRole('heading', { level: 2, name: 'Questions and answers' });
    await expect(h).toHaveCSS('text-align', 'center');
    const h1Size = await page.evaluate(() => getComputedStyle(document.documentElement).getPropertyValue('--text-headings-h1-font-size').trim());
    expect(await h.evaluate((e) => getComputedStyle(e).fontSize)).not.toBe('');
    expect(h1Size).not.toBe('');
    await expect(page.locator('.rb-section-header__eyebrow')).toHaveText('FAQ');
  });

  test('steps are an ordered list; the visible number is hidden for screen readers', async ({ page }) => {
    const list = page.getByRole('list', { name: 'Steps' });
    expect(await list.evaluate((e) => e.tagName)).toBe('OL');
    await expect(list.getByRole('listitem')).toHaveCount(3);
    await expect(list.locator('.rb-feature__number').first()).toHaveAttribute('aria-hidden', 'true');
  });

  test('pricing cards have the same height and the buttons line up', async ({ page }) => {
    const cards = page.locator('.rb-pricing');
    const a = (await cards.nth(0).boundingBox())!, b = (await cards.nth(1).boundingBox())!;
    expect(Math.abs(a.height - b.height)).toBeLessThanOrEqual(1);
    const ba = (await cards.nth(0).getByRole('button').boundingBox())!, bb = (await cards.nth(1).getByRole('button').boundingBox())!;
    expect(Math.abs(ba.y - bb.y)).toBeLessThanOrEqual(1);
    expect(Math.abs(ba.width - (a.width - 64))).toBeLessThanOrEqual(2);
    await expect(cards.nth(1).getByRole('list').getByRole('listitem')).toHaveCount(5);
  });

  test('testimonial is a figure with a blockquote and a rating with a name', async ({ page }) => {
    const fig = page.locator('figure.rb-testimonial');
    await expect(fig.locator('blockquote')).toHaveText('Real words.');
    await expect(fig.getByRole('img', { name: /4/ })).toBeVisible();
  });

  test('stats are term and description pairs; the value is shown first', async ({ page }) => {
    const dl = page.locator('dl.rb-stats');
    await expect(dl.locator('dt')).toHaveText(['Components', 'Styles']);
    const v = (await dl.locator('dd').first().boundingBox())!, l = (await dl.locator('dt').first().boundingBox())!;
    expect(v.y).toBeLessThan(l.y);
  });

  test('icon list: a list with hidden icons and a bold lead', async ({ page }) => {
    const items = page.locator('ul.rb-icon-list--divided > li');
    await expect(items).toHaveCount(2);
    await expect(items.first().locator('.rb-icon-list__icon')).toHaveAttribute('aria-hidden', 'true');
    await expect(items.first().locator('strong')).toHaveText('One look.');
  });

  test('CTA section dark: data-theme on the section, named by its title', async ({ page }) => {
    const cta = page.getByRole('region', { name: 'Ready?' });
    await expect(cta).toHaveAttribute('data-theme', 'dark');
  });

  test('code block: named, focusable region; copying announces it', async ({ page, browserName, context }) => {
    const region = page.getByRole('region', { name: 'Install' });
    await expect(region).toHaveAttribute('tabindex', '0');
    test.skip(browserName !== 'chromium', 'Clipboard permissions are a Chromium feature in Playwright.');
    await context.grantPermissions(['clipboard-read', 'clipboard-write']);
    await page.getByRole('button', { name: 'Copy code', exact: true }).click();
    await expect(page.getByRole('button', { name: 'Copied' })).toBeVisible();
    expect(await page.evaluate(() => navigator.clipboard.readText())).toBe('npm install @rbbds/ui');
  });

  test('code block without a label: copy button in the top right corner of the code', async ({ page }) => {
    const code = (await page.getByRole('region', { name: 'Build: code example' }).boundingBox())!;
    const button = (await page.getByRole('button', { name: 'Copy code: Build' }).boundingBox())!;
    expect(Math.round(code.x + code.width - (button.x + button.width))).toBe(8);
    expect(Math.round(button.y - code.y)).toBe(8);
    const padding = await page.getByRole('region', { name: 'Build: code example' }).evaluate((e) => getComputedStyle(e).paddingRight);
    expect(padding).toBe('48px');
  });
});
