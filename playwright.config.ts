import { defineConfig, devices } from "@playwright/test";
import { shop } from "./shop";

export default defineConfig({
  testDir: "./tests",
  fullyParallel: true,
  reporter: [["html", { open: "never" }], ["list"]],
  use: {
    ...devices["Desktop Chrome"],
    baseURL: shop.url,
    testIdAttribute: "data-test",
    trace: "retain-on-failure",
    screenshot: "only-on-failure",
  },
});
