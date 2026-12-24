import type { Locator, Page } from "@playwright/test";
import { shop } from "../shop";

export class LoginPage {
  readonly email: Locator;
  readonly password: Locator;
  readonly loginButton: Locator;
  readonly error: Locator;

  constructor(private readonly page: Page) {
    this.email = page.getByTestId("email");
    this.password = page.getByTestId("password");
    this.loginButton = page.getByTestId("login-submit");
    this.error = page.getByTestId("login-error");
  }

  async open() {
    await this.page.goto(`${shop.pathPrefix}/auth/login`);
  }

  async login(email: string, password: string) {
    await this.email.fill(email);
    await this.password.fill(password);
    await this.loginButton.click();
  }
}
