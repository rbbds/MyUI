import { expect, test } from '@playwright/test';

const price = (page: import('@playwright/test').Page) => page.getByRole('complementary', { name: 'Price and order' });
const step = (page: import('@playwright/test').Page, id: string) => page.locator(`[data-step-id="${id}"]`);

test.describe('Product configurator template', () => {
  test('first visit: an indicative price that says what it assumes, and the first step open', async ({ page }) => {
    await page.goto('/?s=configurator');
    await expect(price(page)).toContainText('Indicative price');
    await expect(price(page)).toContainText('Based on 1 colour, single-sided, 100 pieces.');
    await expect(page.getByRole('button', { name: /Product colour/ })).toHaveAttribute('aria-expanded', 'true');
    await expect(page.getByRole('button', { name: /Logo/ })).toHaveAttribute('aria-disabled', 'true');
  });

  test('a choice updates the summary of the step, the price and the URL', async ({ page }) => {
    await page.goto('/?s=configurator');
    await page.getByRole('radio', { name: 'Navy blue' }).check({ force: true });
    await expect(step(page, 'colour')).toContainText('Navy blue');
    await step(page, 'colour').getByRole('button', { name: 'Next' }).click();
    await page.getByRole('radio', { name: /4 colours/ }).check({ force: true });
    await expect(price(page)).toContainText('4 colours');
    await expect(price(page)).toContainText('Based on single-sided, 100 pieces.');
    await expect(page).toHaveURL(/c=/);
    await page.reload();
    await expect(step(page, 'print')).toContainText('4 colours');
  });

  test('the action stays enabled when something is missing: it opens the first missing step and says why', async ({ page }) => {
    await page.goto('/?s=configurator');
    await price(page).getByRole('button', { name: 'Add to cart' }).click();
    const trigger = page.getByRole('button', { name: /Product colour/ });
    await expect(trigger).toBeFocused();
    await expect(step(page, 'colour')).toContainText('Choose an option to continue.');
    await expect(page.getByText('Your configuration is saved')).toHaveCount(0);
  });

  test('a warning does not block: fix it with one click, or continue', async ({ page }) => {
    await page.goto('/?s=configurator-warning');
    const logo = step(page, 'logo');
    await expect(logo.getByText('Your file has 4 colours, you chose 2.')).toBeVisible();
    // Two problems on one file: one message, one set of actions.
    await expect(logo.getByText('Check your file')).toBeVisible();
    await expect(logo.getByRole('button', { name: 'Continue anyway' })).toHaveCount(1);
    await logo.getByRole('button', { name: 'Change to 4 colours' }).click();
    await expect(step(page, 'print')).toContainText('4 colours');
    await expect(logo.getByText('Your file has 4 colours, you chose 2.')).toHaveCount(0);
    await logo.getByRole('button', { name: 'Continue anyway' }).click();
    await expect(logo).toContainText('Accepted: Low resolution for this print size');
    await price(page).getByRole('button', { name: 'Add to cart' }).click();
    await expect(page.getByText('Your configuration is saved')).toBeVisible();
  });

  test('a choice that no longer fits asks to choose again, with the reason', async ({ page }) => {
    await page.goto('/?s=configurator-invalid');
    await expect(step(page, 'sides')).toContainText('Not available with full colour.');
    await price(page).getByRole('button', { name: 'Add to cart' }).click();
    await expect(page.getByText('Your configuration is saved')).toHaveCount(0);
    await page.getByRole('radio', { name: /Single-sided/ }).check({ force: true });
    await expect(price(page)).toContainText('Final price');
  });

  test('no price: the page says so and the action becomes a quote request', async ({ page }) => {
    await page.goto('/?s=configurator-unavailable');
    await expect(price(page)).toContainText('Request a quote. We calculate the price for you within one working day.');
    await expect(price(page).getByRole('button', { name: 'Add to cart' })).toHaveCount(0);
    await expect(price(page).getByRole('button', { name: 'Request a quote' })).toHaveCount(1);
  });

  test('locked steps show their value and the reason, without controls', async ({ page }) => {
    await page.goto('/?s=configurator-locked');
    await expect(step(page, 'colour')).toContainText('Fixed in your agreement.');
    await page.getByRole('button', { name: /Product colour/ }).click();
    await expect(step(page, 'colour').getByRole('radio')).toHaveCount(0);
  });

  test('logo first: the print colours are proposed, not changed', async ({ page }) => {
    await page.goto('/?s=configurator-logo-first');
    await page.getByRole('radio', { name: /logo-blue\.svg/ }).check({ force: true });
    await page.getByRole('button', { name: /Print colours/ }).click();
    const print = step(page, 'print');
    await expect(print.getByText('Suggested: 2 colours')).toBeVisible();
    await expect(print.getByRole('radio', { name: /2 colours/ })).not.toBeChecked();
    await print.getByRole('button', { name: 'Use this' }).click();
    await expect(print.getByRole('radio', { name: /2 colours/ })).toBeChecked();
  });

  test('a click while the price is being calculated waits for it and submits once', async ({ page }) => {
    await page.goto('/?s=configurator-slow');
    await expect(price(page)).toContainText('Calculating');
    await price(page).getByRole('button', { name: 'Add to cart' }).click();
    await expect(page.getByText('Your configuration is saved')).toHaveCount(0);
    await expect(page.getByText('Your configuration is saved')).toBeVisible({ timeout: 6000 });
  });

  test('small screen: one column and the Action bar with the total and what is missing', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 800 });
    await page.goto('/?s=configurator');
    const bar = page.getByRole('region', { name: 'Total and action' });
    await expect(bar).toContainText('choose product colour first');
    await bar.getByRole('button', { name: 'Add to cart' }).click();
    await expect(page.getByRole('button', { name: /Product colour/ })).toBeFocused();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  });
});
