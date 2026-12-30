
import { test, expect } from "@playwright/test";

test('First Playwright test', async ({page}) => {

    const productName = 'ZARA COAT 3';
    const products = page.locator(".card-body");
    const email = "anshika@gmail.com";

    await page.goto("https://rahulshettyacademy.com/client");
    await page.locator("input[type='email']").fill(email);
    await page.locator("input[type='password']").fill("Iamking@000");
    await page.getByRole('button', { name: 'Login' }).click();
    await page.waitForLoadState('networkidle');
    await page.locator(".card-body b").first().waitFor();
    
    await page.locator(".card-body").filter({ hasText: productName }).getByRole('button', { name: 'Add To Cart' }).click();
    await page.locator("[routerlink*='cart']").click();

    await page.locator("div li").first().waitFor();
    await expect(page.getByText(productName)).toBeVisible();




    await page.getByRole('button', { name: 'Checkout' }).click();
    await page.getByRole('textbox', { name: 'Select Country' }).pressSequentially("India", { delay: 100 });
    const dropdown = page.locator(".ta-results");
    await dropdown.waitFor();
    await dropdown.getByText("India", { exact: true }).click();
    
    await page.getByText("PLACE ORDER").click();
    await expect(page.getByText(" Thankyou for the order. ")).toBeVisible();
    console.log(await page.locator(".hero-primary").textContent());

    const orderId = await page.locator(".em-spacer-1 .ng-star-inserted").textContent();
    console.log(orderId);

    await page.getByRole('button', { name: 'ORDERS' }).click();
    await page.locator("tbody").waitFor();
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