import type { APIRequestContext } from "@playwright/test";
import { shop } from "../shop";

type Cart = {
  id: string;
  cart_items: { product_id: string; quantity: number }[];
};

export async function createCart(
  request: APIRequestContext,
  productIds: string[],
): Promise<string> {
  const response = await request.post(`${shop.apiUrl}/carts`);

  if (response.status() !== 201) {
    throw new Error(
      `Could not create a cart: ${response.status()} ${await response.text()}`,
    );
  }

  const { id } = await response.json();

  for (const productId of productIds) {
    const added = await request.post(`${shop.apiUrl}/carts/${id}`, {
      data: { product_id: productId, quantity: 1 },
    });

    if (added.status() !== 200) {
      throw new Error(
        `Could not add a product to the cart: ${added.status()} ${await added.text()}`,
      );
    }
  }

  return id;
}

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
