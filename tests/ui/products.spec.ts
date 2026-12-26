import {
  buildOutOfStockProduct,
  getAllProducts,
  getProduct,
  getRegularProducts,
} from "../../api/products";
import { test, expect } from "../../fixtures/test";
import { ProductPage } from "../../pages/product.page";
import { ProductsPage } from "../../pages/products.page";

test.describe("Products", () => {
  test("customer can sort products by price, low to high", async ({ page }) => {
    const productsPage = new ProductsPage(page);

    await productsPage.open();
    await expect(productsPage.productPrice.first()).toBeVisible();
    await productsPage.sortBy("Price (Low - High)");

    await expect(async () => {
      const prices = await productsPage.getPrices();
      const lowToHigh = [...prices].sort((a, b) => a - b);

      expect(prices[0], "Page should show product prices").toBeGreaterThan(0);
      expect(prices, "Prices should go from low to high").toEqual(lowToHigh);
    }).toPass({ timeout: 5_000 });
  });

  test("customer sees only matching products after a search", async ({
    page,
    request,
  }) => {
    const productsPage = new ProductsPage(page);
    const [product] = await getRegularProducts(request);
    const [word] = product.name.toLowerCase().split(" ").slice(-1);

    await productsPage.open();
    await expect(productsPage.productName.first()).toBeVisible();
    await productsPage.search(word);

    await expect(async () => {
      const names = await productsPage.getNames();
      const matching = names.filter((name) =>
        name.toLowerCase().includes(word),
      );

      expect(names, "Search should find the product").toContain(product.name);
      expect(names, `Every product should have "${word}" in its name`).toEqual(
        matching,
      );
    }).toPass({ timeout: 5_000 });
  });

  test("customer cannot buy a product that is out of stock", async ({
    page,
    request,
  }) => {
    const productPage = new ProductPage(page);
    const [{ id }] = await getRegularProducts(request);
    const product = await getProduct(request, id);

    // Mocked because stock changes on the shared shop, so a product that is out of stock is not guaranteed.
    await page.route(`**/products/${id}`, (route) =>
      route.fulfill({ json: buildOutOfStockProduct(product) }),
    );

    await productPage.open(id);
    await expect(productPage.name).toHaveText(product.name);
    await expect(productPage.outOfStock).toHaveText("Out of stock");
    await expect(productPage.addToCartButton).toBeDisabled();
  });

  test("customer can filter products by brand and category together", async ({
    page,
    request,
  }) => {
    const productsPage = new ProductsPage(page);
    const allProducts = await getAllProducts(request);
    const { brand, category } = allProducts[0];
    const matchingNames = allProducts
      .filter(
        (product) =>
          product.brand.id === brand.id && product.category.id === category.id,
      )
      .map((product) => product.name)
      .sort();

    await productsPage.open();
    await expect(productsPage.productName.first()).toBeVisible();
    await productsPage.filterByBrand(brand.id);
    await productsPage.filterByCategory(category.id);

    await expect
      .poll(async () => (await productsPage.getNames()).sort(), {
        message: "Only products of this brand and category should be shown",
      })
      .toEqual(matchingNames);
  });
});
