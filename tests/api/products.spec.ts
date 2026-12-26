import {
  buildOutOfStockProduct,
  getProduct,
  getRegularProducts,
} from "../../api/products";
import { test, expect } from "../../fixtures/test";

test.describe("Products API", () => {
  test("out of stock product has the same fields as a real one", async ({
    request,
  }) => {
    const [{ id }] = await getRegularProducts(request);
    const product = await getProduct(request, id);
    const outOfStockProduct = buildOutOfStockProduct(product);

    const fieldTypes = (item: object) =>
      Object.entries(item).map(([field, value]) => `${field}: ${typeof value}`);

    expect(
      fieldTypes(outOfStockProduct),
      "The mocked product should have the same fields and types as the real one",
    ).toEqual(fieldTypes(product));
  });
});
