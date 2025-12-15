const { test, expect } = require('@playwright/test');
const data = require('../Testdata.json')

test.describe("Data driven testing", () => {

  for (const testData of data) {

    test(`Login with username ${testData.Id}`, async ({ page }) => {

      await page.goto("https://practicetestautomation.com/practice-test-login/");
      await page.locator("#username").fill(testData.Username);
      await page.locator("#password").fill(testData.Password);
      await page.locator("#submit").click();

      // Optional assertion
      // await expect(page).toHaveURL(/logged-in-successfully/);

    });

  }

});