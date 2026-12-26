import type { Locator, Page } from "@playwright/test";

export class CheckoutPage {
  readonly paymentMethod: Locator;
  readonly confirmButton: Locator;
  readonly paymentMessage: Locator;
  readonly orderConfirmation: Locator;

  constructor(private readonly page: Page) {
    this.paymentMethod = page.getByTestId("payment-method");
    this.confirmButton = page.getByTestId("finish");
    this.paymentMessage = page.getByTestId("payment-success-message");
    this.orderConfirmation = page.locator("#order-confirmation");
  }

  async proceedToSignIn() {
    await this.page.getByTestId("proceed-1").click();
  }

  async proceedToAddress() {
    await this.page.getByTestId("proceed-2").click();
  }

  async proceedToPayment() {
    await this.page.getByTestId("proceed-3").click();
  }

  async selectPaymentMethod(method: string) {
    await this.paymentMethod.selectOption({ label: method });
  }

  async confirm() {
    await this.confirmButton.click();
  }
}
