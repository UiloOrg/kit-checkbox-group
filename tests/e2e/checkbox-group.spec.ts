import { expect, test } from '@playwright/test';
import { captureStep } from '@uilo/test-utils/playwright';

test('checkbox-group：全选与限制交互', async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/');
  await expect(page.locator('#app > *')).not.toHaveCount(0);
  await captureStep(page, testInfo, '01-entry');

  const firstGroup = page.locator('.u-checkbox-group').first();
  await firstGroup.locator('.u-checkbox').first().click();
  await expect(firstGroup.locator('.u-checkbox__input').nth(1)).toBeChecked();
  await captureStep(page, testInfo, '02-selected');

  expect(errors).toEqual([]);
});
