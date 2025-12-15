import {test,expect} from '@playwright/test'

test("single upload",async({page})=>{

await page.goto("https://testautomationpractice.blogspot.com/");

/*await page.locator("#singleFileInput").click();

await page.locator("#singleFileInput").setInputFiles("C:\\Users\\ADMIN\\Downloads\\samplefile.pdf");


await page.locator("#multipleFilesInput").click();

await page.locator("#multipleFilesInput").setInputFiles(["C:\\Users\\ADMIN\\Downloads\\samplefile.pdf","C:\\Users\\ADMIN\\Downloads\\samplefile.pdf"]);

await page.waitForTimeout(4000);*/

await page.locator("#multipleFilesInput").click();

await page.locator('#multipleFilesInput').setInputFiles([]);

})