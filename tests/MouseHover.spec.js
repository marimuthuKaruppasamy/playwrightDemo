import {test,expect} from '@playwright/test'

test.skip("DragandDrop",async({page})=>{

await page.goto("https://vinothqaacademy.com/mouse-event/");

let from=await page.locator('#draggableElement')

let to=await page.locator('#droppableElement');

await from.dragTo(to);

await page.waitForTimeout(3000);

})

test("MouseHover",async({page})=>{

    await page.goto("https://vinothqaacademy.com/mouse-event/");

    const element=await page.locator('#textbox');

    await element.hover();

    let title=await element.getAttribute("title");

    expect(title==='Enter First Name').toBeTruthy();

   let dc= await page.locator('#dblclick');

   await dc.dblclick();

  let element1= await page.locator("//*[text()='Double Click Action is Performed']");

   let text=await element1.textContent();

   expect(text.includes('Action is Performed')).toBeTruthy();

   let rc=await page.locator('#rightclick');

   await rc.click({button:'right'});

   let child=await page.locator("//div[@id='myDiv']//child::a");

   for(let i=0;i<=await child.count();i++){

    await child.nth(i).hover();


   }






})

