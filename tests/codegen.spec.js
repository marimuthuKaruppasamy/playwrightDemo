import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://practicetestautomation.com/practice-test-login/');
  await page.getByRole('textbox', { name: 'Username' }).click();
  await page.getByRole('textbox', { name: 'Username' }).fill('student');
 // await page.getByRole('textbox', { name: 'Passwor' }).click();
  /*await page.getByRole('textbox', { name: 'Passwor' }).press('CapsLock');
  await page.getByRole('textbox', { name: 'Passwor' }).fill('P');
  await page.getByRole('textbox', { name: 'Passwor' }).press('CapsLock');
  await page.getByRole('textbox', { name: 'Passwor' }).fill('Password123');*/
  await page.getByRole('button', { name: 'Submit' }).click();
  await page.getByRole('link', { name: 'Log out' }).click();
});