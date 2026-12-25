import { getCart } from "../../api/carts";
import { getRegularProducts } from "../../api/products";
import { test, expect } from "../../fixtures/test";
import { ProductPage } from "../../pages/product.page";

test.describe("Cart", () => {
  test("customer can add a product to the cart", async ({ page, request }) => {
    const productPage = new ProductPage(page);
    const [product] = await getRegularProducts(request);

    await productPage.open(product.id);
    await productPage.addToCart();

    await expect(productPage.message).toHaveText(
      "Product added to shopping cart.",
    );

    const cart = await getCart(request, await productPage.getCartId());
    expect(
      cart.cart_items,
      "Saved cart should have only the added product, with quantity 1",
    ).toEqual([
      expect.objectContaining({ product_id: product.id, quantity: 1 }),
    ]);
  });
});
