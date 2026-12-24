import type { Locator, Page } from "@playwright/test";

export class AccountPage {
  readonly title: Locator;
  readonly userMenu: Locator;

  constructor(page: Page) {
    this.title = page.getByTestId("page-title");
    this.userMenu = page.getByTestId(/^nav-(user-)?menu$/);
  }
}
