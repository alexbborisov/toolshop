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
  brand: { id: string };
  category: { id: string };
};

async function getProducts(
  request: APIRequestContext,
  query = "",
): Promise<Product[]> {
  const response = await request.get(`${shop.apiUrl}/products${query}`);

  if (response.status() !== 200) {
    throw new Error(
      `Could not get products: ${response.status()} ${await response.text()}`,
    );
  }

  return (await response.json()).data;
}

export async function getAllProducts(request: APIRequestContext) {
  const allProducts: Product[] = [];
  let products = await getProducts(request);

  for (let page = 2; products.length > 0; page++) {
    allProducts.push(...products);
    products = await getProducts(request, `?page=${page}`);
  }

  return allProducts;
}

export async function getRegularProducts(request: APIRequestContext) {
  const products = await getProducts(request);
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

export async function getRental(request: APIRequestContext) {
  const [rental] = await getProducts(request, "?is_rental=true");

  if (!rental) {
    throw new Error("The shop has no rentals");
  }

  return rental;
}

export async function getProduct(
  request: APIRequestContext,
  productId: string,
): Promise<Product> {
  const response = await request.get(`${shop.apiUrl}/products/${productId}`);

  if (response.status() !== 200) {
    throw new Error(
      `Could not get the product: ${response.status()} ${await response.text()}`,
    );
  }

  return response.json();
}

export function buildOutOfStockProduct(product: Product): Product {
  return { ...product, ...shop.outOfStock };
}
