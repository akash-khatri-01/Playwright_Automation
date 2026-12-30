import { request } from "@playwright/test";
import { APIUtils } from "../utils/APIUtils";

import {test,expect} from "@playwright/test";

const fakePayloadOrders = {
    data: [],
    message: "No orders found"
};

let apicontext;
let loginPayload;
let response:any;

test.beforeAll(async () => {
    // The shared demo account password changes occasionally; allow override via env vars.
    loginPayload = {
        userEmail: process.env.ECOM_USER_EMAIL || "rahulshetty@gmail.com",
        userPassword: process.env.ECOM_USER_PASSWORD || "Iamking@000"
    };
    apicontext = await request.newContext();
    const apiUtils = new APIUtils(apicontext, loginPayload);
    const token = await apiUtils.getToken();
    response = { Authorization: token };
});


test('Display no orders when the orders API returns fake empty data', async ({ page }) => {
    let ordersRequestIntercepted = false;

    await page.addInitScript(value => {
        window.localStorage.setItem('token', value);
    }, response.Authorization);

    await page.route("**/api/ecom/order/get-orders-for-customer/**", async route => {
        ordersRequestIntercepted = true;
        await route.fulfill({
            status: 200,
            contentType: "application/json",
            body: JSON.stringify(fakePayloadOrders)
        });
    });

    await page.goto("https://rahulshettyacademy.com/client");
    await page.locator("[routerlink*='myorders']").first().click();

    expect(ordersRequestIntercepted).toBeTruthy();
    await expect(page.getByText(/You have No Orders to show at this time/i)).toBeVisible();
    await expect(page.getByRole("button", { name: "View" })).toHaveCount(0);

    console.log(await page.locator(".mt-4").textContent());
});