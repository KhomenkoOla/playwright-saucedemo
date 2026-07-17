import { test } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';
import { users } from '../data/users';

test.describe('Checkout', () => {
  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.open();
    await loginPage.login(users.standard.username, users.standard.password);
  });

  test('Complete checkout successfully', async ({ page }) => {
    const inventoryPage = new InventoryPage(page);
    const cartPage = new CartPage(page);
    const checkoutPage = new CheckoutPage(page);

    await inventoryPage.addProduct('sauce-labs-backpack');
    await inventoryPage.addProduct('sauce-labs-bike-light');

    await inventoryPage.openCart();

    await cartPage.checkout();

    await checkoutPage.fillCheckoutInfo(
      'Anna',
      'Ivanova',
      '33000'
    );

    await checkoutPage.finishOrder();

    await checkoutPage.verifyOrderCompleted();
  });
});