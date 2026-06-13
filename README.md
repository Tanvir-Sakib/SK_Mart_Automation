# SK Mart Automation

End-to-end test suite for [SK Mart](https://skmart-five.vercel.app/) built with [Playwright](https://playwright.dev/).

---

## What's covered

| Area | Tests |
|---|---|
| Auth | Login, logout, registration, negative login/register cases |
| Cart | Add to cart, remove, update quantity, empty cart, checkout flow |
| Orders | Place order, view order history, download invoice PDF, checkout with address |
| Products | Search, filter by category, product details |
| Profile | Update profile, add address, change password |
| Admin | Add product, edit stock, update order status, update shipping fee |

**30 tests total** — tagged `@smoke`, `@regression`, `@critical`, and `@admin`.

---

## Prerequisites

- [Node.js](https://nodejs.org/) v18 or later
- npm (comes with Node.js)

---

## Local setup

**1. Clone the repo**

```bash
git clone https://github.com/Tanvir-Sakib/SK_Mart_Automation.git
cd SK_Mart_Automation
```

**2. Install dependencies**

```bash
npm ci
```

**3. Install Playwright browsers**

```bash
npx playwright install chromium
```

**4. Create the environment file**

Create a file named `.env.staging` in the project root:

```
BASE_URL=https://skmart-five.vercel.app/
```

---

## Running tests

| Command | What it runs |
|---|---|
| `npm test` | Full suite (all 30 tests) |
| `npm run test:smoke` | Smoke tests only (`@smoke`) |
| `npm run test:regression` | Regression tests (`@regression`) |
| `npm run test:critical` | Critical path tests (`@critical`) |
| `npm run test:admin` | Admin tests (`@admin`) |

After a run, open the HTML report:

```bash
npx playwright show-report
```

---

## GitHub Actions CI

The workflow runs automatically on every push or pull request to `main`.

**Required setup (one time):**

1. Go to your repo → **Settings** → **Secrets and variables** → **Actions**
2. Click **New repository secret**
3. Add:
   - **Name:** `BASE_URL`
   - **Value:** `https://skmart-five.vercel.app/`

**Jobs:**

| Job | Trigger | Tests |
|---|---|---|
| Smoke Tests | Every push / PR | `@smoke` only |
| Full Regression | Push to `main` only (after smoke passes) | All tests |

Reports are uploaded as artifacts and kept for 7–30 days.

---

## Project structure

```
SK_Mart_Automation/
├── auth/
│   └── global.setup.js       # Logs in as user and admin, saves auth state
├── pages/                    # Page Object Model
│   ├── AdminPage.js
│   ├── CartPage.js
│   ├── CheckoutPage.js
│   ├── LoginPage.js
│   ├── OrderPage.js
│   ├── ProductPage.js
│   ├── ProfilePage.js
│   └── RegisterPage.js
├── tests/
│   ├── admin/
│   ├── auth/
│   ├── cart/
│   ├── orders/
│   ├── products/
│   └── profile/
├── utils/
│   ├── fixtures.js           # Custom test fixtures (page objects injected per test)
│   └── testData.js           # Shared test data and user factory
├── .github/workflows/
│   └── playwright.yml        # CI workflow
├── .env.staging              # Local env file (gitignored — create this yourself)
└── playwright.config.js
```

---

## Notes

- **Auth state** (`auth/user.json`, `auth/admin.json`) is generated automatically at the start of each run by `global.setup.js` — you don't need to create these.
- **`.env.staging` is gitignored** — every developer and CI environment needs to provide their own `BASE_URL`.
- Tests run against the live staging site at `https://skmart-five.vercel.app/`.
