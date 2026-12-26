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
});
