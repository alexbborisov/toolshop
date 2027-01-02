import { getCart } from "../../api/carts";
import { getRegularProducts, getRental } from "../../api/products";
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
    await expect(
      productPage.message,
      "Customer should see that the product was added",
    ).toHaveText("Product added to shopping cart.");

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

  test("customer can remove a product from the cart", async ({
    page,
    request,
  }) => {
    const productPage = new ProductPage(page);
    const cartPage = new CartPage(page);
    const [first, second] = await getRegularProducts(request);

    await productPage.open(first.id);
    await expect(productPage.name).toHaveText(first.name);
    await productPage.addToCart();
    await expect(cartPage.cartCount).toHaveText("1");

    await productPage.open(second.id);
    await expect(productPage.name).toHaveText(second.name);
    await productPage.addToCart();
    await expect(cartPage.cartCount).toHaveText("2");

    await cartPage.open();
    await expect(cartPage.productName).toHaveText([first.name, second.name]);

    await cartPage.removeProduct(first.name);
    await expect(
      cartPage.productName,
      "Only the second product should be left in the cart",
    ).toHaveText([second.name]);
    await expect(cartPage.cartTotal).toHaveText(`$${second.price.toFixed(2)}`);

    const cart = await getCart(request, await productPage.getCartId());
    expect(
      cart.cart_items,
      "Saved cart should have only the second product",
    ).toEqual([
      expect.objectContaining({ product_id: second.id, quantity: 1 }),
    ]);
  });

  test("customer gets 15% off for a rental and a normal product together", async ({
    page,
    request,
  }) => {
    const productPage = new ProductPage(page);
    const cartPage = new CartPage(page);
    const [product] = await getRegularProducts(request);
    const rental = await getRental(request);
    const subtotal = product.price + rental.price;
    const discount = subtotal * 0.15;

    await productPage.open(product.id);
    await expect(productPage.name).toHaveText(product.name);
    await productPage.addToCart();
    await expect(cartPage.cartCount).toHaveText("1");

    await productPage.open(rental.id);
    await expect(productPage.name).toHaveText(rental.name);
    await productPage.addToCart();
    await expect(cartPage.cartCount).toHaveText("2");

    await cartPage.open();
    await expect(
      cartPage.cartTotal,
      "Cart total should be 15% lower",
    ).toHaveText(`$${(subtotal - discount).toFixed(2)}`);
    await expect(cartPage.subtotal).toHaveText(`$${subtotal.toFixed(2)}`);
    await expect(cartPage.discount).toContainText(`$${discount.toFixed(2)}`);

    await cartPage.removeProduct(rental.name);
    await expect(
      cartPage.cartTotal,
      "Cart total should go back to the normal price",
    ).toHaveText(`$${product.price.toFixed(2)}`);
    await expect(cartPage.discount).toBeHidden();
  });
});
