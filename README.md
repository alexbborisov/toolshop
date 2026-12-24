# Toolshop tests

My portfolio project: automated tests for [Toolshop](https://practicesoftwaretesting.com), a public practice shop, built with Playwright and TypeScript.

## My approach

A passing test should tell me that the shop works correctly. For that, the test has to know the right answer before it looks at the page.

- **The right answer comes from the requirements.** I use Toolshop's [user stories](https://testsmith-io.github.io/practice-software-testing/#/user-stories/v5). If the site does something different, I report a bug. I don't change the test to match it.
- **I test what a customer does.** Every test is a real scenario: the customer does something and gets a result.
- **I test more than the happy path.** What happens when a customer makes a mistake, reaches a limit or tries something they shouldn't matters just as much.
- **Every test prepares its own data.** It never depends on another test or on something that happens to be on the site.
- **I make every test fail once.** If I break it on purpose and it still passes, it isn't checking anything.

## What is covered

**Login**

- Customer can log in and see their account
- Customer cannot log in with a wrong password
- Customer can still log in after 2 wrong passwords
- Account locks after 3 wrong passwords

Next: cart, products and checkout.

## Run it

You need Node.js 20 or newer.

```bash
git clone https://github.com/alexbborisov/toolshop.git
cd toolshop
npm ci
npx playwright install chromium
npx playwright test
```

To watch the tests step by step:

```bash
npx playwright test --ui
```

To open the report from the last run:

```bash
npx playwright show-report
```

## How it is built

| Folder | What it does |
| --- | --- |
| `tests` | The tests and their checks |
| `pages` | Page objects: locators and actions, no checks |
| `fixtures` | What a test needs before it starts, such as a new customer |
| `api` | Calls to the Toolshop API, used to prepare test data |

- **Every test gets a new customer** from a fixture, so tests can run in parallel and in any order.
- **Setup goes through the API, the behaviour under test goes through the browser.** It is faster, and a failure points to the right place.
- **Locators use the site's `data-test` attributes**, so a change in text, language or design doesn't break them.
- **No retries locally.** An unstable test should be noticed, not hidden.

## Good to know

- Toolshop is a public site I don't control. If its API is down, the tests fail during setup with the status code it returned.
- The customers created by the tests stay in Toolshop, because only an admin can delete them. They use made-up names and `example.com` emails.
