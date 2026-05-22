import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://demoqa.com/text-box');
  
  await page.getByRole('textbox', { name: 'Full Name' }).fill('nirosha');
  
  await page.getByRole('textbox', { name: 'name@example.com' }).fill('niroshahm@gmail.com');
 
  await page.getByRole('textbox', { name: 'Current Address' }).fill('shimoga');
  await page.locator('#permanentAddress').click();
  await page.locator('#permanentAddress').fill('shimoga');
  await page.getByRole('button', { name: 'Submit' }).click();
  await page.getByText('Name:nirosha').click();
  await page.getByRole('textbox', { name: 'name@example.com' }).click();
  await expect(page.getByText('Email:niroshahm@gmail.com')).toBeVisible();
});