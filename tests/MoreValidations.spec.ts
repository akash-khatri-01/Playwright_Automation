import { test, expect } from "@playwright/test";
    

test.describe.configure({ mode: 'parallel' });

test("Popup Validations", async ({ page }) => 
    {
        await page.goto("https://rahulshettyacademy.com/AutomationPractice/")

       await expect(page.locator("#displayed-text")).toBeVisible();
       await page.locator("#hide-textbox").click();
       await expect(page.locator("#displayed-text")).toBeHidden();
       page.on("dialog", dialog => dialog.accept());
       await page.locator("#confirmbtn").click();
       await page.locator("#mousehover").hover();
       const iframe = page.locator("#courses-iframe");
       const framespage = page.frameLocator("#courses-iframe");
       const allAccessLink = framespage.locator("li a[href*='lifetime-access']:visible").first();

       // The iframe site (legacy.rahulshettyacademy.com) intermittently returns a
       // "Server Error" page. Reload only the iframe a few times until its nav renders.
       const maxReloads = 3;
       for (let attempt = 0; attempt <= maxReloads; attempt++) {
           const loaded = await allAccessLink.waitFor({ state: "visible", timeout: 10000 }).then(() => true, () => false);
           if (loaded) break;
           if (attempt === maxReloads) {
               throw new Error(`Courses iframe did not load after ${maxReloads} reloads (site may be returning a Server Error)`);
           }
           console.log(`Courses iframe not loaded, reloading (attempt ${attempt + 1}/${maxReloads})`);
           await iframe.evaluate((frame: HTMLIFrameElement) => { frame.src = frame.src; });
       }

       await allAccessLink.click();
       const textcheck = await framespage.locator(".text h2").first().textContent();
       console.log(textcheck?.split(" ")[1]);



    });

    test("Screenshots & Visual Comparison", async ({ page }) => 
    {
        await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
        await expect(page.locator("#displayed-text")).toBeVisible();
        await page.locator("#displayed-text").screenshot({ path: "displayed-text.png" });
       await page.locator("#hide-textbox").click();
        await page.screenshot({ path: "screenshot.png" });
       await expect(page.locator("#displayed-text")).toBeHidden()
       
    });

    test('visual', async ({ page }) => {
        await page.goto("https://www.google.com/");
        expect(await page.screenshot()).toMatchSnapshot("screenshot-visual.png", { maxDiffPixelRatio: 0.04 });

    });
