import { cartExists } from "../../api/carts";
import { getInvoices } from "../../api/invoices";
import { getRegularProducts } from "../../api/products";
import { getToken } from "../../api/users";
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
    const total = product.price * 2;

    await productPage.open(product.id);
    await expect(productPage.name).toHaveText(product.name);
    await productPage.addToCart();
    await expect(cartPage.cartCount).toHaveText("1");

    await cartPage.open();
    await cartPage.changeQuantity(2);
    await expect(cartPage.cartTotal).toHaveText(`$${total.toFixed(2)}`);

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

    const cartId = await productPage.getCartId();
    await checkoutPage.confirm();
    await expect(checkoutPage.orderConfirmation).toBeVisible();
    await expect(
      cartPage.cartCount,
      "Cart should be empty after the order",
    ).toBeHidden();

    const token = await getToken(request, newUser.email, newUser.password);
    const invoices = await getInvoices(request, token);
    expect(
      invoices,
      "Customer should have one invoice, for 2 of the product",
    ).toEqual([
      expect.objectContaining({
        total,
        invoicelines: [
          expect.objectContaining({ product_id: product.id, quantity: 2 }),
        ],
      }),
    ]);
    await expect(checkoutPage.orderConfirmation).toContainText(
      invoices[0].invoice_number,
    );
    await expect
      .poll(() => cartExists(request, cartId), {
        message: "Saved cart should be gone after the order",
      })
      .toBe(false);
  });
});
