import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('http://127.0.0.1:5000/');
  await page.getByRole('navigation').getByRole('textbox', { name: 'Search...' }).click();
  await page.getByRole('button').nth(1).click();
  await page.getByRole('button').nth(1).click();
  await page.getByRole('button', { name: 'Resume' }).click();
  await page.getByRole('navigation').getByRole('textbox', { name: 'Search...' }).click();
  await page.getByRole('navigation').getByRole('textbox', { name: 'Search...' }).fill('resume');
  await page.getByRole('button').first().click();
  await page.getByRole('button', { name: 'Buy Now' }).nth(1).click();
});