import type { APIRequestContext } from "@playwright/test";
import { shop } from "../shop";

type Invoice = {
  invoice_number: string;
  total: number;
  invoicelines: { product_id: string; quantity: number }[];
};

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
