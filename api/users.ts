import { randomUUID } from "node:crypto";
import type { APIRequestContext } from "@playwright/test";
import { shop } from "../shop";

export async function registerUser(request: APIRequestContext) {
  const id = randomUUID()
    .slice(0, 8)
    .replace(/\d/g, (digit) => "ghijklmnop"[Number(digit)]);
  const user = {
    first_name: "Test",
    last_name: `Customer${id}`,
    email: `test-${id}@example.com`,
    password: `Aa1!${id}`,
    ...shop.requiredUserFields,
  };

  const response = await request.post(`${shop.apiUrl}/users/register`, {
    data: user,
  });

  if (response.status() !== 201) {
    throw new Error(
      `Could not register a user: ${response.status()} ${await response.text()}`,
    );
  }

  return { ...user, id: (await response.json()).id };
}

export async function getToken(
  request: APIRequestContext,
  email: string,
  password: string,
): Promise<string> {
  const response = await request.post(`${shop.apiUrl}/users/login`, {
    data: { email, password },
  });

  if (response.status() !== 200) {
    throw new Error(
      `Could not log in: ${response.status()} ${await response.text()}`,
    );
  }

  return (await response.json()).access_token;
}

export async function failLogin(
  request: APIRequestContext,
  email: string,
  times: number,
) {
  for (let attempt = 1; attempt <= times; attempt++) {
    const response = await request.post(`${shop.apiUrl}/users/login`, {
      data: { email, password: "Wrong-password1!" },
    });

    if (response.status() !== 401) {
      throw new Error(
        `Wrong login ${attempt} should return 401, got ${response.status()}`,
      );
    }
  }
}
