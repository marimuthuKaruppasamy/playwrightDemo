const {test,expect}=require('@playwright/test')

test.use({viewport:{height:1100,width:1920}});

test("Keyboard Actions",async({page})=>{

await page.goto("https://www.google.co.in");

await page.locator("textarea[name='q']").focus();

await page.keyboard.type("Ajithkumar");

await page.keyboard.press('ArrowLeft');

await page.keyboard.down("Shift");

for(let i=0;i<=4;i++){

await page.keyboard.press("ArrowLeft");

}

await page.keyboard.up("Shift");

await page.keyboard.press("Backspace");

await page.keyboard.press("Enter");




})