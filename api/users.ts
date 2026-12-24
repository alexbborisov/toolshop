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

export async function failLogin(
  request: APIRequestContext,
  email: string,
  times: number,
) {
  for (let attempt = 1; attempt <= times; attempt++) {
    const response = await request.post(`${API_URL}/users/login`, {
      data: { email, password: "Wrong-password1!" },
    });

    if (response.status() !== 401) {
      throw new Error(
        `Wrong login ${attempt} should return 401, got ${response.status()}`,
      );
    }
  }
}
