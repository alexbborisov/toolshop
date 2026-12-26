const shops = {
  correct: {
    url: "https://practicesoftwaretesting.com",
    pathPrefix: "",
    apiUrl: "https://api.practicesoftwaretesting.com",
    requiredUserFields: {
      address: {
        street: "Hoppenbrouwerlaan",
        house_number: "1",
        city: "Banholt",
        state: "Gelderland",
        country: "NL",
        postal_code: "3511AA",
      },
    },
    outOfStock: { in_stock: false },
    hasCartApi: true,
    invoiceFields: {
      billing_street: "Hoppenbrouwerlaan",
      billing_city: "Banholt",
      billing_state: "Gelderland",
      billing_country: "NL",
      billing_postal_code: "3511AA",
      payment_method: "cash-on-delivery",
      payment_details: {},
    },
  },
  buggy: {
    url: "https://with-bugs.practicesoftwaretesting.com",
    pathPrefix: "/#",
    apiUrl: "https://api-with-bugs.practicesoftwaretesting.com",
    requiredUserFields: {
      address: "Test street 1",
      city: "Utrecht",
      state: "Utrecht",
      country: "NL",
      postcode: "3511AA",
      dob: "1990-01-01",
    },
    outOfStock: { stock: 0 },
    hasCartApi: false,
    invoiceFields: {
      billing_address: "Test street 1",
      billing_city: "Utrecht",
      billing_state: "Utrecht",
      billing_country: "NL",
      billing_postcode: "3511AA",
      payment_method: "Cash on Delivery",
    },
  },
};

const name = process.env.SHOP ?? "correct";

if (name !== "correct" && name !== "buggy") {
  throw new Error(`SHOP should be "correct" or "buggy", got "${name}"`);
}

export const shop = shops[name];
