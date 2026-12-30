import { expect, test, Page } from '@playwright/test';

const BASE_URL = 'https://opensource-demo.orangehrmlive.com';
const ADMIN_USERNAME = 'Admin';
const ADMIN_PASSWORD = 'admin123';

async function login(page: Page): Promise<void> {
    await page.goto(BASE_URL);

    await page.locator('input[name="username"]').fill(ADMIN_USERNAME);
    await page.locator('input[name="password"]').fill(ADMIN_PASSWORD);
    await page.locator('button[type="submit"]').click();
}

test.describe('OrangeHRM Demo', () => {
    test('logs in successfully', async ({ page }) => {
        await login(page);

        await expect(
            page.getByRole('heading', { name: 'Dashboard' }),
        ).toBeVisible();
    });

    test('navigates through the main modules', async ({ page }) => {
        await login(page);

        await page.getByRole('link', { name: 'Admin' }).click();
        await expect(
            page.locator('.oxd-topbar-header-breadcrumb-module'),
        ).toHaveText('Admin');

        await page.getByRole('link', { name: 'PIM' }).click();
        await expect(
            page.locator('.oxd-topbar-header-breadcrumb-module'),
        ).toHaveText('PIM');

        await page.getByRole('link', { name: 'Leave' }).click();
        await page.getByRole('link', { name: 'Time' }).click();
        await page.getByRole('link', { name: 'Recruitment' }).click();

        await page
            .locator('a[href="/web/index.php/pim/viewMyDetails"]')
            .click();

        await page.getByRole('link', { name: 'Performance' }).click();
        await expect(
            page.locator('.oxd-topbar-header-breadcrumb-module'),
        ).toHaveText('Performance');

        await page.getByRole('link', { name: 'Directory' }).click();
        await page.getByRole('link', { name: 'Maintenance' }).click();
        await page.getByRole('link', { name: 'Claim' }).click();
        await page.getByRole('link', { name: 'Buzz' }).click();
    });
});