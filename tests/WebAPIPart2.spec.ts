
import { test, expect } from '@playwright/test';

let webContext: any;
// The shared demo account password changes occasionally; allow override via env vars.
const email = process.env.ECOM_USER_EMAIL || "rahulshetty@gmail.com";
const password = process.env.ECOM_USER_PASSWORD || "Iamking@000";

test.beforeEach(async ({browser}) => {
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto("https://rahulshettyacademy.com/client");
    await page.locator("#userEmail").fill(email);
    await page.locator("#userPassword").fill(password);
    await page.locator("#login").click();
    // Wait for the logged-in dashboard so the auth token is in localStorage before saving state
    await page.locator(".card-body b").first().waitFor();
    await context.storageState({ path: 'state.json' });
    await context.close();
    // Reuse the saved login state in a fresh context
    webContext = await browser.newContext({ storageState: 'state.json' });
    

});


test('First Playwright test', async () => {

    const page = await webContext.newPage();
    await page.goto("https://rahulshettyacademy.com/client");

    const productName = 'ZARA COAT 3';
    const products = page.locator(".card-body");

    
    await page.locator(".card-body b").first().waitFor();
    const titles = await page.locator(".card-body b").allTextContents();
    console.log(titles);

    const count = await products.count();
    for (let i = 0; i < count; ++i) 
        {
            if(await products.nth(i).locator("b").textContent() === productName) {
                await products.nth(i).locator("text= Add To Cart").click();
                break;
            } 
        }
        await page.locator("[routerlink*='cart']").click();
        await page.locator("div li").first().waitFor();

        const bool = await page.locator("h3:has-text('ZARA COAT 3')").isVisible();
        expect(bool).toBeTruthy();

        await page.locator("text=Checkout").click();
        await page.locator("[placeholder='Select Country']").pressSequentially("ind");
        const dropdown = page.locator(".ta-results");
        await dropdown.waitFor();
        const optionsCount = await dropdown.locator("button").count();
        for (let i = 0; i < optionsCount; ++i) 
            {
           const text = await dropdown.locator("button").nth(i).textContent();

            if (text === " India") {
                await dropdown.locator("button").nth(i).click();
                break;
            }
           
            }
            await expect(page.locator(".user__name [type='text']").first()).toHaveText(email);
            await page.locator(".action__submit").click();
            await expect(page.locator(".hero-primary")).toHaveText(" Thankyou for the order. ");
            console.log(await page.locator(".hero-primary").textContent());

             const orderId = await page.locator(".em-spacer-1 .ng-star-inserted").textContent();
            console.log(orderId);

            await page.locator("[routerlink*='myorders']").first().click();
            await page.locator("tbody tr").first().waitFor();
            const rows = await page.locator("tbody tr")
            for (let i = 0; i < await rows.count(); ++i) {
                const row = rows.nth(i);
                // orderId from confirmation page contains "| id |", th contains only the id
                const rowOrderId = (await row.locator("th").textContent()).trim();
                if (rowOrderId !== "" && orderId.includes(rowOrderId)) {
                    await row.locator("button").first().click();
                    break;
                }
            }
            const orderIdDetails = (await page.locator(".col-text").textContent()).trim();
            console.log(orderIdDetails);
            expect(orderId.includes(orderIdDetails)).toBeTruthy();

});