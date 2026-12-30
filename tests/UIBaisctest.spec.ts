
import { test, expect } from '@playwright/test';

test('First Playwright test', async ({page}) => {

    const userName = page.locator("#username");
    const signInBtn = page.locator("#signInBtn");
    const cardTitle = page.locator(".card-body a");

     await page.goto("https://rahulshettyacademy.com/loginpagePractice");
     console.log(await page.title());
    await expect(page).toHaveTitle("LoginPage Practise | Rahul Shetty Academy");

    await userName.fill("rahulshetty");
    await page.locator("#password").fill("Learning@830$3mK2");
    await signInBtn.click();
    console.log(await page.locator("[style*='block']").textContent());
    await expect(page.locator("[style*='block']")).toContainText("Incorrect");

    await userName.fill("");
    await userName.fill("rahulshettyacademy");
    await signInBtn.click();
    console.log(await cardTitle.first().textContent());
    console.log(await cardTitle.nth(1).textContent());
    const allTitles = await cardTitle.allTextContents();
    console.log(allTitles);

});


    test('UI Controls', async ({page}) => {


     await page.goto("https://rahulshettyacademy.com/loginpagePractice");
     const userName = page.locator("#username")
     const signInBtn = page.locator("#signInBtn");
     const dropdown = page.locator("select.form-control");
     await dropdown.selectOption("consult");
     await page.locator(".radiotextsty").last().click();
     await page.locator("#okayBtn").click();
     await expect (page.locator(".radiotextsty").last()).toBeChecked();
     console.log(await page.locator(".radiotextsty").last().isChecked());
     await page.locator("#terms").click();
     console.log(await page.locator("#terms").isChecked());

     
     

});


    test('Child windows handling', async ({browser}) => {

            const context = await browser.newContext();
             const page = await context.newPage();
                  const userName = page.locator("#username")

             await page.goto("https://rahulshettyacademy.com/loginpagePractice");
            const documentLink = page.locator("[href*='documents-request']");
            
            const [newPage] = await Promise.all(

                [
                    context.waitForEvent('page'),
                    documentLink.click(),
        
             ])
             const text = await newPage.locator(".red").textContent();
             const arrayText = text?.split("@") ?? [];
             const domain = arrayText[1]?.trim().split(" ")[0] ?? "";
             console.log(domain);
             await page.locator("#username").fill(domain);
             console.log(await page.locator("#username").textContent());
                 
            
            


    });