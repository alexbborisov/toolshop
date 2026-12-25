import type { Locator, Page } from "@playwright/test";

export class CartPage {
  readonly cartLink: Locator;
  readonly cartCount: Locator;
  readonly productName: Locator;
  readonly quantity: Locator;
  readonly itemTotal: Locator;
  readonly cartTotal: Locator;

  constructor(private readonly page: Page) {
    this.cartLink = page.getByTestId("nav-cart");
    this.cartCount = page.getByTestId("cart-quantity");
    this.productName = page.getByTestId("product-title");
    this.quantity = page.getByTestId("product-quantity");
    this.itemTotal = page.getByTestId("line-price");
    this.cartTotal = page.getByTestId("cart-total");
  }

  async open() {
    await this.cartLink.click();
  }

  async changeQuantity(quantity: number) {
    await this.quantity.fill(String(quantity));
    await this.quantity.blur();
  }

  async removeProduct(name: string) {
    await this.page
      .getByRole("row")
      .filter({ has: this.page.getByText(name, { exact: true }) })
      .locator(".btn-danger")
      .click();
  }
}
