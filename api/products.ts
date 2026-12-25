import type { APIRequestContext } from "@playwright/test";
import { shop } from "../shop";

type Product = {
  id: string;
  name: string;
  price: number;
  in_stock?: boolean;
  stock?: number;
  is_rental: boolean;
  is_location_offer: boolean;
};

export async function getRegularProducts(request: APIRequestContext) {
  const response = await request.get(`${shop.apiUrl}/products`);

  if (response.status() !== 200) {
    throw new Error(
      `Could not get products: ${response.status()} ${await response.text()}`,
    );
  }

  const products: Product[] = (await response.json()).data;
  const regularProducts = products.filter(
    (product) =>
      (product.in_stock || product.stock) &&
      !product.is_rental &&
      !product.is_location_offer,
  );

  if (regularProducts.length === 0) {
    throw new Error("No regular product is in stock");
  }

  return regularProducts;
}
