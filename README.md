# Toolshop tests

My portfolio project: automated tests for [Toolshop](https://practicesoftwaretesting.com), a public practice shop, built with Playwright and TypeScript.

Toolshop also has a [buggy version](https://with-bugs.practicesoftwaretesting.com). The same tests run on both: they pass on the correct shop and fail where the buggy one is broken.

## My approach

A passing test should tell me that the shop works correctly. For that, the test has to know the right answer before it looks at the page.

- **The right answer comes from the requirements.** I use Toolshop's [user stories](https://testsmith-io.github.io/practice-software-testing/#/user-stories/v5). If the site does something different, I report a bug. I don't change the test to match it.
- **I test what a customer does.** Every test is a real scenario: the customer does something and gets a result.
- **I test more than the happy path.** What happens when a customer makes a mistake, reaches a limit or tries something they shouldn't matters just as much.
- **Every test prepares its own data.** It never depends on another test or on something that happens to be on the site.
- **I make every test fail once.** If I break it on purpose and it still passes, it isn't checking anything.

## Run it

You need Node.js 20 or newer.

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

**3. Run the same tests on the buggy shop.** Some should fail, because they found a bug.

```bash
SHOP=buggy npx playwright test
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
- **Setup goes through the API where possible, the behaviour under test goes through the browser.** It is faster, and a failure points to the right place.
- **The tests use the real shop, and I mock only what I can't rely on.** For example, no product is guaranteed to be out of stock, so that test changes the stock in the shop's response. An API test checks that the mocked product still has the same fields as a real one.
- **Locators use the site's `data-test` attributes** where they exist, so a change in text, language or design doesn't break them.
- **No retries locally.** An unstable test should be noticed, not hidden.

## Good to know

- Toolshop is a public site I don't control. If its API is down, the tests fail during setup with the status code it returned.
- The customers created by the tests stay in Toolshop, because only an admin can delete them. They use made-up names and `example.com` emails.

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
