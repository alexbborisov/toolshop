import { getRegularProducts } from "../../api/products";
import { test, expect } from "../../fixtures/test";
import { CartPage } from "../../pages/cart.page";
import { CheckoutPage } from "../../pages/checkout.page";
import { LoginPage } from "../../pages/login.page";
import { ProductPage } from "../../pages/product.page";

test.describe("Checkout", () => {
  test("customer can buy a product", async ({ page, request, newUser }) => {
    const productPage = new ProductPage(page);
    const cartPage = new CartPage(page);
    const loginPage = new LoginPage(page);
    const checkoutPage = new CheckoutPage(page);
    const [product] = await getRegularProducts(request);
    const total = `$${(product.price * 2).toFixed(2)}`;

    await productPage.open(product.id);
    await expect(productPage.name).toHaveText(product.name);
    await productPage.addToCart();
    await expect(cartPage.cartCount).toHaveText("1");

    await cartPage.open();
    await cartPage.changeQuantity(2);
    await expect(cartPage.cartTotal).toHaveText(total);

    await checkoutPage.proceedToSignIn();
    await loginPage.login(newUser.email, newUser.password);
    await checkoutPage.proceedToAddress();
    await checkoutPage.proceedToPayment();

    await checkoutPage.selectPaymentMethod("Cash on Delivery");
    await expect(
      checkoutPage.confirmButton,
      "Cash on Delivery should not need any extra details",
    ).toBeEnabled();
    await checkoutPage.confirm();
    await expect(checkoutPage.paymentMessage).toBeVisible();

    await checkoutPage.confirm();
    await expect(checkoutPage.orderConfirmation).toBeVisible();
    await expect(
      cartPage.cartCount,
      "Cart should be empty after the order",
    ).toBeHidden();
  });
});
