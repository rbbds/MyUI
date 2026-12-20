import { expect, test } from '@playwright/test';

test('Product card: description, stacked badges and a "from" price', async ({ page }) => {
  await page.goto('/?s=product-card-b2b');
  const card = page.locator('#pc');
  await expect(card.getByText('Delivered within 10 working days')).toBeVisible();
  await expect(card.getByText('From')).toBeVisible();
  await expect(card.getByText('per piece')).toBeVisible();
  await expect(card.getByText('excl. VAT')).toBeVisible();
  const b1 = await page.locator('#b1').boundingBox();
  const b2 = await page.locator('#b2').boundingBox();
  expect(b2!.y).toBeGreaterThan(b1!.y + b1!.height - 1);
});
