import type { APIRequestContext } from "@playwright/test";
import { shop } from "../shop";

type Cart = {
  id: string;
  cart_items: { product_id: string; quantity: number }[];
};

export async function getCart(
  request: APIRequestContext,
  cartId: string,
): Promise<Cart> {
  const response = await request.get(`${shop.apiUrl}/carts/${cartId}`);

  if (response.status() !== 200) {
    throw new Error(
      `Could not get the cart: ${response.status()} ${await response.text()}`,
    );
  }

  return response.json();
}

export async function cartExists(request: APIRequestContext, cartId: string) {
  const response = await request.get(`${shop.apiUrl}/carts/${cartId}`);

  if (response.status() !== 200 && response.status() !== 404) {
    throw new Error(
      `Could not check the cart: ${response.status()} ${await response.text()}`,
    );
  }

  return response.status() === 200;
}
