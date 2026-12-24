import { test, expect } from "../../fixtures/test";
import { AccountPage } from "../../pages/account.page";
import { LoginPage } from "../../pages/login.page";

test.describe("Login", () => {
  test("customer can log in and see their account", async ({
    page,
    newUser,
  }) => {
    const loginPage = new LoginPage(page);
    const accountPage = new AccountPage(page);

    await loginPage.open();
    await loginPage.login(newUser.email, newUser.password);

    await expect(page).toHaveURL("/account");
    await expect(accountPage.title).toHaveText("My account");
    await expect(accountPage.userMenu).toHaveText(
      `${newUser.first_name} ${newUser.last_name}`,
    );
  });

  test("customer cannot log in with a wrong password", async ({
    page,
    newUser,
  }) => {
    const loginPage = new LoginPage(page);

    await loginPage.open();
    await loginPage.login(newUser.email, "Wrong-password1!");

    await expect(loginPage.error).toHaveText("Invalid email or password");
    await expect(page).toHaveURL("/auth/login");
  });
});
