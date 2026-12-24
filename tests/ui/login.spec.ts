import { failLogin } from "../../api/users";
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

    await expect(page).toHaveURL(/\/account$/);
    await expect(accountPage.title).toHaveText("My account");
    await expect(
      accountPage.userMenu,
      "Menu should show the name of the customer who logged in",
    ).toHaveText(`${newUser.first_name} ${newUser.last_name}`);
  });

  test("customer cannot log in with a wrong password", async ({
    page,
    newUser,
  }) => {
    const loginPage = new LoginPage(page);

    await loginPage.open();
    await loginPage.login(newUser.email, "Wrong-password1!");

    await expect(loginPage.error).toHaveText("Invalid email or password");
    await expect(page).toHaveURL(/\/auth\/login$/);
  });

  test("customer can still log in after 2 wrong passwords", async ({
    page,
    request,
    newUser,
  }) => {
    const loginPage = new LoginPage(page);
    await failLogin(request, newUser.email, 2);

    await loginPage.open();
    await loginPage.login(newUser.email, newUser.password);

    await expect(page).toHaveURL(/\/account$/);
  });

  test("account locks after 3 wrong passwords", async ({
    page,
    request,
    newUser,
  }) => {
    const loginPage = new LoginPage(page);
    await failLogin(request, newUser.email, 3);

    await loginPage.open();
    await loginPage.login(newUser.email, newUser.password);

    await expect(
      loginPage.error,
      "Account should be locked after 3 wrong passwords, even with the correct password",
    ).toHaveText(
      "Account locked, too many failed attempts. Please contact the administrator.",
    );
  });
});
