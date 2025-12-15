import {test,expect} from '@playwright/test'

test('dropdown using visibleText',async({page})=>{

    await page.goto('https://manojkumar4636.github.io/Selenium_Practice_Hub/pages/Dropdown.html');

    const dropdown1=await page.locator('#dropdown1');

    await dropdown1.selectOption({label:'Appium'});

})

test('dropdown using value',async({page})=>{

    await page.goto('https://manojkumar4636.github.io/Selenium_Practice_Hub/pages/Dropdown.html');

    const dropdown1=await page.locator('#dropdown1');

    await dropdown1.selectOption({value:'1'});



})

test('dropdown using index',async({page})=>{

    await page.goto('https://manojkumar4636.github.io/Selenium_Practice_Hub/pages/Dropdown.html');

    const dropdown1=await page.locator('#dropdown1');

    await dropdown1.selectOption({index:4});



})

test('Get no of values in dropdown',async({page})=>{

await page.goto('https://manojkumar4636.github.io/Selenium_Practice_Hub/pages/Dropdown.html');

let dd=await page.$$(".dropdown option");

for(let i=0;i<await dd.length;i++){

let list=await dd[i].textContent();

console.log(list);

}

})

test('Using sendkeys',async({page})=>{

    await page.goto('https://manojkumar4636.github.io/Selenium_Practice_Hub/pages/Dropdown.html');

    let dd=await page.locator("//*[@id='contentblock']/section/div[5]/select");

    dd.type("Selenium");

})

test('multiple select',async({page})=>{

    await page.goto('https://manojkumar4636.github.io/Selenium_Practice_Hub/pages/Dropdown.html');

    let dd=await page.locator("//*[@id='contentblock']/section/div[6]/select");

    dd.selectOption(['Selenium','Appium']);

    

})


