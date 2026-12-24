import { test as base } from "@playwright/test";
import { registerUser } from "../api/users";

type Fixtures = {
  newUser: Awaited<ReturnType<typeof registerUser>>;
};

export const test = base.extend<Fixtures>({
  newUser: async ({ request }, use) => {
    const user = await registerUser(request);
    await use(user);
  },
});

export { expect } from "@playwright/test";  
