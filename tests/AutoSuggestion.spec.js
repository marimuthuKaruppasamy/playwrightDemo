const {test,expect}=require('@playwright/test')


test("AutoCompletion",async({page})=>{

    await page.goto("https://www.amazon.in/?&tag=googhydrabk1-21&ref=pd_sl_5szpgfto9i_e&adgrpid=155259813593&hvpone=&hvptwo=&hvadid=674893540034&hvpos=&hvnetw=g&hvrand=1840551750683912309&hvqmt=e&hvdev=c&hvdvcmdl=&hvlocint=&hvlocphy=9302586&hvtargid=kwd-64107830&hydadcr=14452_2316413&gad_source=1");

    await page.locator('#twotabsearchtextbox').type("watch");

    
    
    for(let i=0;i<=await suggestion.count();i++){

    let text=await suggestion.nth(i).textContent();

    console.log("Print"+text);

    if(text==='Under ₹1,000'){

     suggestion.nth(i).click();

     break;

    }


    }











})