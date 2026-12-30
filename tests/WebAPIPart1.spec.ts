import { APIUtils } from '../utils/APIUtils';

import { test, expect, request } from '@playwright/test';
const loginPayload = {
    userEmail: "anshika@gmail.com",
    userPassword: "Iamking@000"
};

let apicontext;
let apiUtils;
let response:any;

test.beforeAll(async () => {

    apicontext = await request.newContext();
    apiUtils = new APIUtils(apicontext, loginPayload);
    const token = await apiUtils.getToken();

    // Look up the current product id so the payload stays valid across DB resets
    const productsResponse = await apicontext.post("https://rahulshettyacademy.com/api/ecom/product/get-all-products",
        {
            data: {},
            headers: { 'Authorization': token }
        });
    expect(productsResponse.ok()).toBeTruthy();
    const products = (await productsResponse.json()).data;
    const product = products.find((p:any) => p.productName === 'ZARA COAT 3');
    expect(product).toBeTruthy();

    const orderPayload = { orders: [{ country: "India", productOrderedId: product._id }] };
    response = await apiUtils.createOrder(orderPayload, token);
    console.log(response.OrderId);

});


test('Place an order and verify it', async ({page}) => {

    await page.addInitScript(value => {
        window.localStorage.setItem('token', value);
    }, response.Authorization
);

    await page.goto("https://rahulshettyacademy.com/client");

    // Navigate to My Orders and open the order created via API
    await page.locator("[routerlink*='myorders']").first().click();
    await page.locator("tbody").waitFor();
    const rows = page.locator("tbody tr");
    for (let i = 0; i < await rows.count(); ++i) {
        const row = rows.nth(i);
        if (response.OrderId === ((await row.locator("th").textContent()) ?? "").trim()) {
            await row.locator("button").first().click();
            break;
        }
    }

    const orderIdDetails = ((await page.locator(".col-text").textContent()) ?? "").trim();
    console.log(orderIdDetails);
    expect(orderIdDetails.includes(response.OrderId)).toBeTruthy();

});