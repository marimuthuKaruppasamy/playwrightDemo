import {test,expect} from '@playwright/test'

test("Noramal alert",async({page})=>{


    await page.goto("https://manojkumar4636.github.io/Selenium_Practice_Hub/pages/Alert.html");

    await page.on("dialog",async(dialog)=>{

        console.log(await dialog.type());

        console.log(await dialog.message());

        await dialog.accept();

    })

    await page.locator("//button[text()='Alert Box']").click();

})

test("Confirm alert",async({page})=>{

    await page.goto("https://manojkumar4636.github.io/Selenium_Practice_Hub/pages/Alert.html");

    await page.on("dialog",async(dialog)=>{

    console.log(await dialog.type());

       
    console.log(await dialog.message());

    await dialog.dismiss();

    
    })

    await page.locator("//button[text()='Confirm Box']").click();
})

test("prombt alert",async({page})=>{

    await page.goto("https://manojkumar4636.github.io/Selenium_Practice_Hub/pages/Alert.html");

    await page.on("dialog",async(dialog)=>{

        //expect(dialog.type).toContain("prompt");

        console.log(await dialog.type());

       // console.log(await dialog.message)

        expect(await dialog.message()).toContain("Please enter your training institute name");

        await dialog.type("AIMore");

        await dialog.accept();
    })

    await page.locator("//button[text()='Prompt Box']").click();

})



