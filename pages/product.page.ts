import type { Locator, Page } from "@playwright/test";
import { shop } from "../shop";

export class ProductPage {
  readonly addToCartButton: Locator;
  readonly message: Locator;

  constructor(private readonly page: Page) {
    this.addToCartButton = page.getByTestId("add-to-cart");
    this.message = page.getByRole("alert");
  }

  async open(productId: string) {
    await this.page.goto(`${shop.pathPrefix}/product/${productId}`);
  }

  async addToCart() {
    await this.addToCartButton.click();
  }
}
