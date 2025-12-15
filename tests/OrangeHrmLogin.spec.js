const {test,expect}=require('@playwright/test')

//test.use({viewport:{width:1500,height:1000}})

test('OrangeHrmLogin',async({page})=>{

    console.log(await page.viewportSize().height);

    console.log(await page.viewportSize().width);

    await page.goto('https://www.cookscape.com/');

    await page.locator('//*[@id="root"]/div[3]/div/div[1]/div/div[1]/div/div').click();

    

    

})