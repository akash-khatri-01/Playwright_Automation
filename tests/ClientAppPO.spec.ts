import dataset from '../utils/placeorderdata.json';
import POManager from './pageobjects/POManager';
import { test, expect } from '../utils/test-base';

for(const data of dataset)
{
    test(`Client App login for ${data.productName}`, async ({page}) => {

    const productName = data.productName;
    const products = page.locator(".card-body");
    const poManager = new POManager(page);
    const email = data.username;
    const password = data.password;
    const loginPage = poManager.getLoginPage();
    const dashboardPage = poManager.getDashboardPage();
    await loginPage.goTo();
    await loginPage.validLogin(email, password);
    await dashboardPage.searchProduct(productName);
    await dashboardPage.NavigateToCart();
    

        const bool = await page.locator(`h3:has-text('${productName}')`).isVisible();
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
                const rowOrderId = (await row.locator("th").textContent())?.trim()?? "";
                if (rowOrderId !== "" && (orderId as string).includes(rowOrderId)) {
                    await row.locator("button").first().click();
                    break;
                }
            }
            const orderIdDetails = (await page.locator(".col-text").textContent())?.trim() ?? "";
            console.log(orderIdDetails);
            expect((orderId as string).includes(orderIdDetails)).toBeTruthy();

});
}

 test.extend<{ testDataforOrder: (typeof dataset)[number] }>({
    testDataforOrder: async ({}, use) => {
        await use(dataset[0]!);
    },
 })(`Client App login `, async ({page,testDataforOrder: data}) => {

    const productName = data.productName;
    const products = page.locator(".card-body");
    const poManager = new POManager(page);
    const email = data.username;
    const password = data.password;
    const loginPage = poManager.getLoginPage();
    const dashboardPage = poManager.getDashboardPage();
    await loginPage.goTo();
    await loginPage.validLogin(email,password);
    await dashboardPage.searchProduct(productName);
    await dashboardPage.NavigateToCart();
    

        const bool = await page.locator(`h3:has-text('${productName}')`).isVisible();
        expect(bool).toBeTruthy();

        await page.locator("text=Checkout").click();
        await page.locator("[placeholder='Select Country']").pressSequentially("ind");
        const dropdown = page.locator(".ta-results");
        await dropdown.waitFor();
        const optionsCount = await dropdown.locator("button").count();
        for (let i = 0; i < optionsCount; ++i) {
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
        const rows = page.locator("tbody tr");
        for (let i = 0; i < await rows.count(); ++i) {
            const row = rows.nth(i);
            const rowOrderId = (await row.locator("th").textContent())?.trim()??"";
            if (rowOrderId !== "" && ((orderId as string).includes(rowOrderId))) {
                await row.locator("button").first().click();
                break;
            }
        }
        const orderIdDetails = (await page.locator(".col-text").textContent())?.trim() ?? "";
        console.log(orderIdDetails);
        expect((orderId as string).includes(orderIdDetails)).toBeTruthy();
});