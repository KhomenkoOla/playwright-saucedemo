import { Page, expect } from '@playwright/test';

export class CartPage {
  constructor(private page: Page) {}

  async verifyProductsCount(count: number) {
    await expect(this.page.locator('.cart_item')).toHaveCount(count);
  }

  async removeProduct(productName: string) {
    await this.page.locator(`#remove-${productName}`).click();
  }

  async checkout() {
    await this.page.locator('[data-test="checkout"]').click();
  }
}