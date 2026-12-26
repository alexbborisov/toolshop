const shops = {
  correct: {
    url: "https://practicesoftwaretesting.com",
    pathPrefix: "",
    apiUrl: "https://api.practicesoftwaretesting.com",
    requiredUserFields: {},
    outOfStock: { in_stock: false },
  },
  buggy: {
    url: "https://with-bugs.practicesoftwaretesting.com",
    pathPrefix: "/#",
    apiUrl: "https://api-with-bugs.practicesoftwaretesting.com",
    requiredUserFields: {
      address: "Test street 1",
      city: "Utrecht",
      country: "NL",
      dob: "1990-01-01",
    },
    outOfStock: { stock: 0 },
  },
};

const name = process.env.SHOP ?? "correct";

if (name !== "correct" && name !== "buggy") {
  throw new Error(`SHOP should be "correct" or "buggy", got "${name}"`);
}

export const shop = shops[name];
