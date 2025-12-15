//const{test,expect}=require('@playwright/test')

import{test,expect} from '@playwright/test'

test.use({viewport:{width:1000,height:1500}})



test.only('VerifyGoogleTitle',async({page})=>{

    await page.goto('https://manojkumar4636.github.io/Selenium_Practice_Hub/home.html');

    await page.locator("//h5[text()='Edit']").screenshot({path:'tests/screenshot'+Date.now+'element.png',});

    /*//await page.screenshot({path:'tests/screenshot/'+Date.now()+'google.png'});

    //await page.screenshot({path:'tests/screenshot'+Date.now()+'fullpage.png',fullPage:true});

    const url= await page.url();

    await expect(page).toHaveURL(url);

    console.log('This is url for google='+url);

    var title=await page.title();

    expect(title===('Google')).toBeTruthy();*/
})