import { Page } from '@playwright/test';

export class InventoryPage {
  constructor(private page: Page) {}

  async addProduct(productName: string) {
    await this.page.locator(`#add-to-cart-${productName}`).click();
  }

  async openCart() {
    await this.page.locator('.shopping_cart_link').click();
  }
}