import { randomUUID } from "node:crypto";
import type { APIRequestContext } from "@playwright/test";

const API_URL = "https://api.practicesoftwaretesting.com";

export async function registerUser(request: APIRequestContext) {
  const id = randomUUID().slice(0, 8);
  const user = {
    first_name: "Test",
    last_name: `Customer-${id}`,
    email: `test-${id}@example.com`,
    password: `Aa1!${id}`,
  };

  const response = await request.post(`${API_URL}/users/register`, {
    data: user,
  });

  if (response.status() !== 201) {
    throw new Error(
      `Could not register a user: ${response.status()} ${await response.text()}`,
    );
  }

  return user;
}
