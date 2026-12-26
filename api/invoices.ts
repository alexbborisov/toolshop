import type { APIRequestContext } from "@playwright/test";
import { shop } from "../shop";
import { createCart } from "./carts";
import { getToken } from "./users";

type Invoice = {
  invoice_number: string;
  total: number;
  invoicelines: { product_id: string; quantity: number }[];
};

export async function createInvoice(
  request: APIRequestContext,
  user: { id: string; email: string; password: string },
  product: { id: string; price: number },
): Promise<{ id: string }> {
  const token = await getToken(request, user.email, user.password);
  const order = shop.hasCartApi
    ? { cart_id: await createCart(request, product.id) }
    : {
        user_id: user.id,
        total: product.price,
        invoice_items: [
          { product_id: product.id, unit_price: product.price, quantity: 1 },
        ],
      };

  const response = await request.post(`${shop.apiUrl}/invoices`, {
    headers: { Authorization: `Bearer ${token}` },
    data: { ...shop.invoiceFields, ...order },
  });

  if (response.status() !== 201) {
    throw new Error(
      `Could not create an invoice: ${response.status()} ${await response.text()}`,
    );
  }

  return response.json();
}

export async function getInvoices(
  request: APIRequestContext,
  token: string,
): Promise<Invoice[]> {
  const response = await request.get(`${shop.apiUrl}/invoices`, {
    headers: { Authorization: `Bearer ${token}` },
  });

  if (response.status() !== 200) {
    throw new Error(
      `Could not get invoices: ${response.status()} ${await response.text()}`,
    );
  }

  return (await response.json()).data;
}
