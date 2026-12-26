import type { Locator, Page } from "@playwright/test";
import { shop } from "../shop";

export class ProductsPage {
  readonly sort: Locator;
  readonly productPrice: Locator;

  constructor(private readonly page: Page) {
    this.sort = page.getByTestId("sort");
    this.productPrice = page.getByTestId("product-price");
  }

  async open() {
    await this.page.goto(`${shop.pathPrefix}/`);
  }

  async sortBy(option: string) {
    await this.sort.selectOption({ label: option });
  }

  async getPrices() {
    const prices = await this.productPrice.allTextContents();
    return prices.map((price) => Number(price.replace("$", "")));
  }
}
