import { test, expect } from '@playwright/test';
import { LoginPage } from '../pageobjects_ts/LoginPage';

test('Login page loads in browser', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goTo();

    // Verify the login form is visible
    await expect(loginPage.userName).toBeVisible();
    await expect(loginPage.password).toBeVisible();
    await expect(loginPage.signInbutton).toBeVisible();
});

// Set LOGIN_EMAIL and LOGIN_PASSWORD env vars to run this test
test('Valid login', async ({ page }) => {
    const env = (globalThis as typeof globalThis & {
        process?: { env?: Record<string, string | undefined> };
    }).process?.env;
    const email = env?.LOGIN_EMAIL;
    const password = env?.LOGIN_PASSWORD;
    test.skip(!email || !password, 'LOGIN_EMAIL / LOGIN_PASSWORD not set');

    const loginPage = new LoginPage(page);
    await loginPage.goTo();
    await loginPage.validLogin(email!, password!);
    await expect(page).toHaveURL(/dashboard/);
});
