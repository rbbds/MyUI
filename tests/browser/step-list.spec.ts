import { expect, test, type Page } from '@playwright/test';

const header = (page: Page, name: RegExp) => page.getByRole('button', { name });
const top = async (page: Page, name: RegExp) => (await header(page, name).boundingBox())!.y;

test.describe('Step list', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/?s=step-list');
    await page.evaluate(() => window.scrollTo(0, 600));
  });

  test('every step is in the page; the header gives the status and the chosen value', async ({ page }) => {
    await expect(header(page, /Colour completed\. Navy/)).toHaveAttribute('aria-expanded', 'true');
    await expect(header(page, /Print busy\. Checking/)).toHaveAttribute('aria-expanded', 'false');
    await expect(page.locator('[data-step-id="c"]')).toContainText('Hidden content c');
    await expect(page.getByText('Hidden content c')).toBeHidden();
    await expect(page.getByRole('listitem')).toHaveCount(3);
  });

  test('opening another step closes the first and keeps the clicked header in place', async ({ page }) => {
    const before = await top(page, /Print/);
    await header(page, /Print/).click();
    await expect(header(page, /Print/)).toHaveAttribute('aria-expanded', 'true');
    await expect(header(page, /Colour/)).toHaveAttribute('aria-expanded', 'false');
    expect(Math.abs((await top(page, /Print/)) - before)).toBeLessThanOrEqual(1);
  });

  test('a button inside a step that opens the next one: focus moves to that header, which stays in place', async ({ page }) => {
    const before = await top(page, /Print/);
    await page.getByRole('button', { name: 'Next' }).click();
    await expect(header(page, /Print/)).toBeFocused();
    expect(Math.abs((await top(page, /Print/)) - before)).toBeLessThanOrEqual(1);
  });

  test('works with the keyboard', async ({ page }) => {
    await header(page, /Print/).focus();
    await page.keyboard.press('Enter');
    await expect(header(page, /Print/)).toHaveAttribute('aria-expanded', 'true');
    await page.keyboard.press('Space');
    await expect(header(page, /Print/)).toHaveAttribute('aria-expanded', 'false');
  });

  test('a disabled step can be reached and read, not opened', async ({ page }) => {
    const logo = header(page, /Logo not available yet\. Choose a print first/);
    await expect(logo).toHaveAttribute('aria-disabled', 'true');
    await logo.click({ force: true });
    await expect(logo).toHaveAttribute('aria-expanded', 'false');
  });

  test('a change of status is announced', async ({ page }) => {
    await header(page, /Print/).click();
    await expect(page.getByRole('status')).toHaveText('');
    await page.getByRole('button', { name: 'Finish check' }).click();
    await expect(page.getByRole('status')).toHaveText('Print: needs attention. 3 colours found');
    await expect(page.locator('[data-step-id="b"]')).toHaveAttribute('data-status', 'warning');
  });
});
