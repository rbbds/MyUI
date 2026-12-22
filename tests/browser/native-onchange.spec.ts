import { expect, test } from '@playwright/test';

// 2.0.0: Search input, Slider and Password input give the native event in onChange, like Input.
test.beforeEach(async ({ page }) => { await page.goto('/?s=native-onchange'); });

test('uncontrolled: the field keeps its own state, and both callbacks run once per change', async ({ page }) => {
  const search = page.getByRole('searchbox', { name: 'Search own' });
  await search.press('a');
  await expect(search).toHaveValue('a');
  const slider = page.getByRole('slider', { name: 'Slider own' });
  await slider.press('ArrowRight');
  await expect(slider).toHaveValue('51');
  await expect(slider).toHaveAttribute('aria-valuetext', '51');
  const password = page.getByLabel('Password own', { exact: true });
  await password.press('x');
  await expect(password).toHaveValue('x');
  await expect(page.getByTestId('log')).toHaveText('search:value:a search:event:change:a slider:value:51 slider:event:change:51 password:value:x password:event:change:x');
});

test('controlled with only onChange: the event sets the value', async ({ page }) => {
  const search = page.getByRole('searchbox', { name: 'Search set' });
  await search.pressSequentially('ab');
  await expect(search).toHaveValue('ab');
  const slider = page.getByRole('slider', { name: 'Slider set' });
  await slider.press('ArrowRight');
  await expect(slider).toHaveValue('11');
  const password = page.getByLabel('Password set', { exact: true });
  await password.pressSequentially('ab');
  await expect(password).toHaveValue('ab');
});

test('Search input: Escape and the clear button call onValueChange, not onChange', async ({ page }) => {
  const search = page.getByRole('searchbox', { name: 'Search own' });
  await search.press('a');
  await search.press('Escape');
  await expect(search).toHaveValue('');
  await expect(page.getByTestId('log')).toHaveText('search:value:a search:event:change:a search:value:');
  await search.press('b');
  await page.getByRole('button', { name: 'Clear search' }).first().click();
  await expect(search).toHaveValue('');
  await expect(search).toBeFocused();
  await expect(page.getByTestId('log')).toHaveText('search:value:a search:event:change:a search:value: search:value:b search:event:change:b search:value:');
});

test('an old onChange in plain JavaScript does not block typing in Quantity stepper', async ({ page }) => {
  await page.goto('/?s=old-onchange');
  const field = page.getByRole('spinbutton', { name: 'Quantity' });
  await field.fill('7');
  await field.press('Enter');
  await expect(field).toHaveValue('7');
});
