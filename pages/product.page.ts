import type { Locator, Page } from "@playwright/test";
import { shop } from "../shop";

export class ProductPage {
  readonly name: Locator;
  readonly addToCartButton: Locator;
  readonly message: Locator;
  readonly outOfStock: Locator;

  constructor(private readonly page: Page) {
    this.name = page.getByTestId("product-name");
    this.addToCartButton = page.getByTestId("add-to-cart");
    this.message = page.getByRole("alert");
    this.outOfStock = page.getByTestId("out-of-stock");
  }

  async open(productId: string) {
    await this.page.goto(`${shop.pathPrefix}/product/${productId}`);
  }

  async addToCart() {
    await this.addToCartButton.click();
  }

  async getCartId() {
    const cartId = await this.page.evaluate(() =>
      sessionStorage.getItem("cart_id"),
    );

    if (!cartId) {
      throw new Error("The browser has no cart id");
    }

    return cartId;
  }
}
