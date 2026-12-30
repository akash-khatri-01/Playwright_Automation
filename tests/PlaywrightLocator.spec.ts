    import {test,expect} from '@playwright/test';

    test('Playwright Special Locator', async ({ page }) => {
        test.setTimeout(60_000);
        const slowExpect = expect.configure({ timeout: 10_000 });
        page.setDefaultTimeout(9_000);
        await page.goto('https://rahulshettyacademy.com/angularpractice');
        await page.getByLabel("Check me out if you Love IceCreams!").check();
        await page.getByLabel("Employed").check();
        await page.getByLabel("Gender").selectOption("Female");
        await page.getByPlaceholder("Password").fill("abc123");
        await page.getByRole("button", { name: "Submit" }).click();

        //5 seconds default timeout for expect assertions 
        await slowExpect(page.getByText("Success! The Form has been submitted successfully!.")).toBeVisible();
        await page.getByRole("link", { name: "Shop" }).click();
        await slowExpect(page.locator(".my-4").first()).toHaveText("Shop Name");
        await page.locator("app-card").filter({ hasText: "iphone X" }).getByRole("button", { name: "Add" }).click();

    });
