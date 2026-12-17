import { expect, test } from '@playwright/test';
import { captureStep } from '@uilo/test-utils/playwright';

test('checkbox-group：全选、限制与自定义插槽', async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/');
  const groups = page.locator('.u-checkbox-group');
  await expect(groups).toHaveCount(4);
  await captureStep(page, testInfo, '01-entry', { selector: '.u-checkbox-group' });

  const all = groups.nth(0);
  const selectAll = all.getByRole('checkbox', { name: '全选技能' });
  await expect(selectAll).not.toBeChecked();
  await all.getByText('全选技能', { exact: true }).click();
  await expect(selectAll).toBeChecked();
  await expect(all.getByRole('checkbox', { name: '设计' })).toBeChecked();
  await expect(all.getByRole('checkbox', { name: '前端' })).toBeChecked();
  await expect(all.getByRole('checkbox', { name: '后端' })).toBeChecked();
  await expect(all.getByRole('checkbox', { name: '测试' })).toBeDisabled();
  await all.getByText('全选技能', { exact: true }).click();
  await expect(selectAll).not.toBeChecked();
  await expect(all.getByRole('checkbox', { name: '设计' })).not.toBeChecked();
  await expect(all.getByRole('checkbox', { name: '前端' })).not.toBeChecked();

  await all.getByText('前端', { exact: true }).click();
  await expect(all.getByRole('checkbox', { name: '前端' })).toBeChecked();
  await all.getByText('前端', { exact: true }).click();
  await expect(all.getByRole('checkbox', { name: '前端' })).not.toBeChecked();

  const limited = groups.nth(1);
  const one = limited.getByRole('checkbox', { name: '选项一' });
  const two = limited.getByRole('checkbox', { name: '选项二' });
  await expect(one).toBeChecked();
  await expect(page.getByText('已选 1 项，限制 1 至 2 项', { exact: true })).toBeVisible();
  await expect(one).toBeDisabled();
  await limited.getByText('选项二', { exact: true }).click();
  await expect(two).toBeChecked();
  await expect(page.getByText('已选 2 项，限制 1 至 2 项', { exact: true })).toBeVisible();
  await expect(limited.getByRole('checkbox', { name: '选项三' })).toBeDisabled();

  const custom = groups.nth(2);
  await custom.getByText('自定义 B', { exact: true }).click();
  await expect(custom.getByRole('checkbox', { name: '自定义 B' })).toBeChecked();
  await expect(page.getByText('最近变化：custom-a、custom-b', { exact: true })).toBeVisible();
  await custom.getByText('自定义 A', { exact: true }).click();
  await expect(custom.getByRole('checkbox', { name: '自定义 A' })).not.toBeChecked();
  await expect(page.getByText('最近变化：custom-b', { exact: true })).toBeVisible();

  const disabled = groups.nth(3);
  await expect(disabled.getByRole('checkbox', { name: '读取' })).toBeDisabled();
  await expect(disabled.getByRole('checkbox', { name: '写入' })).toBeDisabled();
  await captureStep(page, testInfo, '02-custom', { selector: '.u-checkbox-group' });
  expect(errors).toEqual([]);
});
