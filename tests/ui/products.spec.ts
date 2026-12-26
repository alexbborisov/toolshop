import { test, expect } from "../../fixtures/test";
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
});
