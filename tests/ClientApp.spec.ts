import { test, expect } from "@playwright/test";


test('First Playwright test', async ({page}) => {

    const productName = 'ZARA COAT 3';
    const products = page.locator(".card-body");
    const email = "anshika@gmail.com";

    await page.goto("https://rahulshettyacademy.com/client");
    await page.locator("#userEmail").fill(email);
    await page.locator("#userPassword").fill("Iamking@000");
    await page.locator("#login").click();
    //await page.waitForLoadState('networkidle');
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
                const rowOrderId = (await row.locator("th").textContent())?.trim() ?? "";
                if (rowOrderId !== "" && (orderId ?? "").includes(rowOrderId)) {
                    await row.locator("button").first().click();
                    break;
                }
            }
            const orderIdDetails = (await page.locator(".col-text").textContent())?.trim() ?? "";
            console.log(orderIdDetails);
            expect((orderId ?? "").includes(orderIdDetails)).toBeTruthy();

});