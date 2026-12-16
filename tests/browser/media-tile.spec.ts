import { expect, test } from '@playwright/test';

test.describe('Media tile', () => {
  test.beforeEach(async ({ page }) => { await page.goto('/?s=media-tile'); });

  test('the radio is named by the file name and described by meta and status', async ({ page }) => {
    const b = page.getByRole('radio', { name: 'logo-b.jpg' });
    await expect(b).toHaveAccessibleDescription('JPG · 1.2 MB Low resolution');
    await expect(page.getByRole('group', { name: 'Choose a logo' })).toBeVisible();
  });

  test('a click anywhere on the tile chooses it; the preview too', async ({ page }) => {
    const box = (await page.locator('.rb-media-tile').nth(1).locator('.rb-media-tile__preview').boundingBox())!;
    await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2);
    await expect(page.getByTestId('value')).toHaveText('b');
    await expect(page.getByRole('radio', { name: 'logo-b.jpg' })).toBeChecked();
  });

  test('the remove button removes, and does not choose the tile', async ({ page }) => {
    await page.getByRole('button', { name: 'Remove logo-b.jpg' }).click();
    await expect(page.getByTestId('removed')).toHaveText('b');
    await expect(page.getByTestId('value')).toHaveText('a');
  });

  test('arrow keys move the choice, as in a radio group', async ({ page }) => {
    await page.getByRole('radio', { name: 'logo-a.svg' }).focus();
    await page.keyboard.press('ArrowRight');
    await expect(page.getByTestId('value')).toHaveText('b');
  });

  test('a file that is uploading cannot be chosen and shows its progress', async ({ page }) => {
    await expect(page.getByRole('radio', { name: 'logo-c.png' })).toBeDisabled();
    await expect(page.getByRole('progressbar', { name: 'Uploading logo-c.png' })).toHaveAttribute('aria-valuenow', '40');
  });

  test('the upload tile is a file input named by its text', async ({ page }) => {
    const input = page.getByLabel('Upload file');
    await expect(input).toHaveAccessibleDescription('PNG or SVG');
    await input.setInputFiles({ name: 'new.png', mimeType: 'image/png', buffer: Buffer.from('x') });
    await expect(page.getByTestId('files')).toHaveText('new.png');
  });
});
