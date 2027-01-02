# Toolshop tests

My portfolio project: automated tests for [Toolshop](https://practicesoftwaretesting.com), a public practice shop, built with Playwright and TypeScript.

Toolshop also has a [buggy version](https://with-bugs.practicesoftwaretesting.com). The same 15 tests run on both: all of them pass on the correct shop, and 9 fail on the buggy one, each because of a [real bug](#bugs-found).

## My approach

Before I write a test, I check Toolshop's [user stories](https://testsmith-io.github.io/practice-software-testing/#/user-stories/v5) to see what should happen. If the site does something else, I identify that as a bug, and the test stays as it is.

I test things a customer would really do, like buying a product or mistyping a password. Each test creates the customers and carts it needs, so I can run any test on its own.

When a test is finished, I break it on purpose to make sure it can fail.

## Run it

You need Node.js 22 or newer.

**1. Install the project**

```bash
git clone https://github.com/alexbborisov/toolshop.git
cd toolshop
npm ci
npx playwright install chromium
```

**2. Run the tests on the correct shop.** They should all pass.

```bash
npx playwright test
```

**3. Run the same tests on the buggy shop.** 9 of the 15 should fail, because they found a [bug](#bugs-found).

```bash
SHOP=buggy npx playwright test
```

On Windows, use PowerShell:

```powershell
$env:SHOP="buggy"; npx playwright test; Remove-Item Env:SHOP
```

**4. Open the report** to see what failed, with screenshots.

```bash
npx playwright show-report
```

To watch the tests step by step, add `--ui` to either test command.

## How it is built

| Folder or file | What it does |
| --- | --- |
| `tests` | The tests and their checks |
| `pages` | Page objects: locators and actions, no checks |
| `fixtures` | What a test needs before it starts, such as a new customer |
| `api` | Calls to the Toolshop API, used to prepare test data and check what was saved |
| `shop.ts` | The addresses and settings of the correct and the buggy shop |

- **Tests never share a customer or a cart**, so they can run in parallel and in any order.
- **Setup goes through the API where possible.** It is faster, and a failure points to the right place. The test itself uses the browser, except for the API tests.
- **The tests use the real shop, and I mock only what I can't rely on.** For example, no product is guaranteed to be out of stock, so that test changes the stock in the shop's response. An API test checks that the mocked product still has the same fields as a real one.
- **Locators use the site's `data-test` attributes** where they exist, so a change in text, language or design doesn't break them.
- **No retries.** An unstable test should be noticed, not hidden.

## Good to know

- Toolshop is a public site I don't control. If its API is down, the tests fail during setup with the status code it returned.
- The customers and orders created by the tests stay in Toolshop. The customers use made-up names and `example.com` emails.

## What is covered

**Login**

- Customer can log in and see their account
- Customer cannot log in with a wrong password
- Customer can still log in after 2 wrong passwords
- Account locks after 3 wrong passwords

**Cart**

- Customer can add a product and change its quantity in the cart
- Customer can remove a product from the cart
- Customer gets 15% off for a rental and a normal product together

**Products**

- Customer can sort products by price, low to high
- Customer sees only matching products after a search
- Customer cannot buy a product that is out of stock
- Customer can filter products by brand and category together
- API: out of stock product has the same fields as a real one

**Checkout**

- Customer can buy a product, and the order is saved as an invoice

**Invoices**

- API: invoices cannot be read without logging in
- API: customer cannot open another customer's invoice

## Bugs found

All of these are on the buggy shop.

| Area | Bug |
| --- | --- |
| Invoices | Anyone can read invoices without logging in |
| Invoices | A customer can open another customer's invoice |
| Login | The account doesn't lock after 3 wrong passwords |
| Login | The menu shows "User Data not found" instead of the customer's name |
| Cart | Adding a product shows an error message |
| Cart | Removing a product does nothing |
| Cart | There is no 15% discount for a rental and a normal product together |
| Checkout | Cash on Delivery asks for account details |
| Products | "Price (Low - High)" shows the most expensive products first |
