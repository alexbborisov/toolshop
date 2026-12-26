import type { Locator, Page } from "@playwright/test";
import { shop } from "../shop";

export class ProductsPage {
  readonly sort: Locator;
  readonly productPrice: Locator;
  readonly productName: Locator;
  readonly searchInput: Locator;
  readonly searchButton: Locator;

  constructor(private readonly page: Page) {
    this.sort = page.getByTestId("sort");
    this.productPrice = page.getByTestId("product-price");
    this.productName = page.getByTestId("product-name");
    this.searchInput = page.getByTestId("search-query");
    this.searchButton = page.getByTestId("search-submit");
  }

  async open() {
    await this.page.goto(`${shop.pathPrefix}/`);
  }

  async sortBy(option: string) {
    await this.sort.selectOption({ label: option });
  }

  async search(text: string) {
    await this.searchInput.fill(text);
    await this.searchButton.click();
  }

  async filterByBrand(brandId: string) {
    await this.page.getByTestId(`brand-${brandId}`).check();
  }

  async filterByCategory(categoryId: string) {
    await this.page.getByTestId(`category-${categoryId}`).check();
  }

  async getNames() {
    const names = await this.productName.allTextContents();
    return names.map((name) => name.trim());
  }

  async getPrices() {
    const prices = await this.productPrice.allTextContents();
    return prices.map((price) => Number(price.replace("$", "")));
  }
}
