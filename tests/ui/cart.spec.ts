import { getCart } from "../../api/carts";
import { getRegularProducts } from "../../api/products";
import { test, expect } from "../../fixtures/test";
import { CartPage } from "../../pages/cart.page";
import { ProductPage } from "../../pages/product.page";

test.describe("Cart", () => {
  test("customer can add a product and change its quantity in the cart", async ({
    page,
    request,
  }) => {
    const productPage = new ProductPage(page);
    const cartPage = new CartPage(page);
    const [product] = await getRegularProducts(request);
    const priceForOne = `$${product.price.toFixed(2)}`;
    const priceForThree = `$${(product.price * 3).toFixed(2)}`;

    await productPage.open(product.id);
    await productPage.addToCart();
    await expect(productPage.message).toHaveText(
      "Product added to shopping cart.",
    );

    await cartPage.open();
    await expect(cartPage.productName).toHaveText(product.name);
    await expect(cartPage.quantity).toHaveValue("1");
    await expect(cartPage.cartTotal).toHaveText(priceForOne);

    await cartPage.changeQuantity(3);
    await expect(cartPage.itemTotal).toHaveText(priceForThree);
    await expect(cartPage.cartTotal).toHaveText(priceForThree);

    const cart = await getCart(request, await productPage.getCartId());
    expect(
      cart.cart_items,
      "Saved cart should have only the added product, with quantity 3",
    ).toEqual([
      expect.objectContaining({ product_id: product.id, quantity: 3 }),
    ]);
  });
});
