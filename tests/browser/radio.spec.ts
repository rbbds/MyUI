import { expect, test } from '@playwright/test';

const bg = (page: import('@playwright/test').Page, name: string) =>
  page.getByLabel(name).evaluate((el) => getComputedStyle(el.closest('.rb-check__control')!).backgroundColor);

test.describe('Radio', () => {
  test('a radio in a group without a choice looks unselected, not like a checked one', async ({ page }) => {
    await page.goto('/?s=radio-unchecked');
    // A radio matches :indeterminate while nothing in its group is checked. That must not give it the checked style.
    expect(await page.getByLabel('Navy').evaluate((el) => el.matches(':indeterminate'))).toBe(true);
    expect(await bg(page, 'Navy')).toBe(await bg(page, 'Unchecked'));
    await page.getByText('Navy').click();
    await page.mouse.move(0, 0);
    const unchecked = await bg(page, 'Unchecked');
    await expect.poll(() => bg(page, 'Navy')).not.toBe(unchecked);
    expect(await bg(page, 'Black')).toBe(await bg(page, 'Unchecked'));
  });
  test('an indeterminate checkbox keeps its checked style', async ({ page }) => {
    await page.goto('/?s=radio-unchecked');
    const unchecked = await bg(page, 'Unchecked');
    await expect.poll(() => bg(page, 'Some')).not.toBe(unchecked);
  });
});
