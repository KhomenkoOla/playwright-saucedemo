import { test } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';
import { users } from '../data/users';

test.describe('Shopping Cart', () => {
  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.open();
    await loginPage.login(users.standard.username, users.standard.password);
  });

  test('Add two products and remove one', async ({ page }) => {
    const inventoryPage = new InventoryPage(page);
    const cartPage = new CartPage(page);

    await inventoryPage.addProduct('sauce-labs-backpack');
    await inventoryPage.addProduct('sauce-labs-bike-light');

    await inventoryPage.openCart();

    await cartPage.verifyProductsCount(2);

    await cartPage.removeProduct('sauce-labs-backpack');

    await cartPage.verifyProductsCount(1);
  });
});