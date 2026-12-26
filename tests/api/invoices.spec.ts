import { createInvoice } from "../../api/invoices";
import { getRegularProducts } from "../../api/products";
import { getToken, registerUser } from "../../api/users";
import { test, expect } from "../../fixtures/test";
import { shop } from "../../shop";

test.describe("Invoices API", () => {
  test("invoices cannot be read without logging in", async ({ request }) => {
    const response = await request.get(`${shop.apiUrl}/invoices`);

    expect(
      response.status(),
      "Invoices should be refused without a login",
    ).toBe(401);
  });

  test("customer cannot open another customer's invoice", async ({
    request,
    newUser: owner,
  }) => {
    const otherCustomer = await registerUser(request);
    const [product] = await getRegularProducts(request);
    const invoice = await createInvoice(request, owner, product);

    const openInvoice = async (user: { email: string; password: string }) =>
      request.get(`${shop.apiUrl}/invoices/${invoice.id}`, {
        headers: {
          Authorization: `Bearer ${await getToken(request, user.email, user.password)}`,
        },
      });

    const ownerResponse = await openInvoice(owner);
    expect(
      ownerResponse.status(),
      "Owner should be able to open the invoice",
    ).toBe(200);

    const otherResponse = await openInvoice(otherCustomer);
    expect(
      otherResponse.status(),
      "Invoice should not be found for another customer",
    ).toBe(404);
  });
});
