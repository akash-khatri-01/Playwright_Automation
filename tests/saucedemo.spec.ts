import { expect, test } from '@playwright/test';

test('User can purchase a fleece jacket', async ({ page }) => {
  await test.step('Login', async () => {
    await page.goto('https://www.saucedemo.com');

    await expect(page).toHaveTitle(/Swag Labs/);

    await page.locator('#user-name').fill('standard_user');
    await page.locator('#password').fill('secret_sauce');
    await page.locator('#login-button').click();

    await expect(page).toHaveURL(/inventory\.html/);
    await expect(page.locator('.inventory_item')).toHaveCount(6);
  });

  await test.step('Add jacket to cart', async () => {
    await page
      .locator('#add-to-cart-sauce-labs-fleece-jacket')
      .click();

    await expect(page.locator('.shopping_cart_badge')).toHaveText('1');
  });

  await test.step('Enter checkout information', async () => {
    await page.locator('.shopping_cart_badge').click();

    await expect(page).toHaveURL(/cart\.html/);

    await page.locator('#checkout').click();

    await expect(page).toHaveURL(/checkout-step-one\.html/);

    await page.locator('#first-name').fill('John');
    await page.locator('#last-name').fill('Doe');
    await page.locator('#postal-code').fill('12345');

    await page.locator('#continue').click();

    await expect(page).toHaveURL(/checkout-step-two\.html/);
  });

  await test.step('Complete checkout', async () => {
    await page.locator('#finish').click();

    await expect(page).toHaveURL(/checkout-complete\.html/);
    await expect(page.locator('.complete-text')).toHaveText(
      'Your order has been dispatched, and will arrive just as fast as the pony can get there!'
    );
  });

  await test.step('Generate PDF order', async () => {
    await page.locator('#generate-pdf-order').click();
  });
});