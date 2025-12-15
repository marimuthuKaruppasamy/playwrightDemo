const { test, expect } = require('@playwright/test');

test("Perform action on 2nd child window", async ({ browser }) => {

    const context = await browser.newContext();
    const page = await context.newPage();

    await page.goto("https://letcode.in/window");

    // Click button → 2 child windows open
    const [child1, child2] = await Promise.all([
        context.waitForEvent("page"),
        context.waitForEvent("page"),
        page.locator("#multi").click()
    ]);

    await child1.waitForLoadState();
    await child2.waitForLoadState();

    // Get array of all opened windows/tabs
    const pages = context.pages();

    console.log("Total windows opened:", pages.length);

    const secondChild = pages[2];   // 👈 This is the correct 2nd child window

    console.log("2nd child window title:", await secondChild.title());
    console.log("2nd child URL:", await secondChild.url());

    //await secondChild.pause();

    // Perform any action on 2nd child window
    //await secondChild.getByRole('link', { name: 'Introduction' }).click();
});