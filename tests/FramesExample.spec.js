const {test,expect}= require('@playwright/test')

test('frames',async({page})=>{

    await page.goto("https://ui.vision/demo/webtest/frames/");

   let frames= await page.frames();

   console.log(frames.length);

   let frame1=await page.frame({url:"https://ui.vision/demo/webtest/frames/frame_1.html"});

   await frame1.locator("//input[@name='mytext1']").fill('Ajith');

   let frame2=await page.frameLocator("//frame[@src='frame_2.html']"); 

   frame2.locator("//input[@name='mytext2']").type('BhairavMithran');

   let frame3=await page.frame({url:'https://ui.vision/demo/webtest/frames/frame_3.html'});

   const childframes=await frame3.childFrames();

   console.log(childframes);

   await childframes[0].locator('//div[@id="i21"]').click();

   await page.pause();



})