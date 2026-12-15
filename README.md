# Playwright Toolshop: Test Automation Framework

[![Playwright tests](https://github.com/lamerushman/playwright-toolshop/actions/workflows/playwright.yml/badge.svg?branch=main)](https://github.com/lamerushman/playwright-toolshop/actions/workflows/playwright.yml)

A UI and API test automation framework built with **Playwright** and **TypeScript**
for the [Toolshop](https://practicesoftwaretesting.com) demo web shop,
running in **GitHub Actions**.

The test selection is risk-based and documented in
**[docs/TEST-STRATEGY.md](docs/TEST-STRATEGY.md)**. Every test name starts with a
scenario ID from that document (e.g. `LOG-01`), so each test traces back to a risk.

## Tech stack

| Tool | Used for |
|---|---|
| Playwright Test | UI and API testing, test runner, reports, traces |
| TypeScript | Type-safe test code |
| Faker | Unique test data |
| dotenv | Environment configuration |
| GitHub Actions | CI: runs on every push, pull request and nightly |

## Project structure

```
├── .github/workflows/playwright.yml   CI pipeline
├── docs/TEST-STRATEGY.md              What we test, why, and at which level
├── src/
│   ├── api/ToolshopApi.ts             API client used by API tests and for test-data setup
│   ├── config/env.ts                  Reads environment settings in one place
│   ├── data/users.ts                  Test users and data builders
│   ├── fixtures/index.ts              Custom fixtures: inject page objects and API client into tests
│   └── pages/                         Page Objects (locators + actions, no assertions)
├── tests/
│   ├── setup/auth.setup.ts            Logs in once and saves the session
│   ├── api/                           API tests (no browser)
│   └── ui/                            Browser tests
├── playwright.config.ts               Browsers, projects, reporters, retries
└── .env.example                       Template for local settings
```

## Getting started

Requirements: [Node.js](https://nodejs.org) 22 or newer, and Git.

```bash
npm install
npx playwright install chromium
cp .env.example .env
```

## Running tests

| Command | What it does |
|---|---|
| `npm test` | Run all tests (headless) |
| `npm run test:smoke` | Run only tests tagged `@smoke` |
| `npm run test:api` | Run only API tests |
| `npm run test:ui-mode` | Open Playwright UI mode: best for learning and debugging |
| `npm run test:headed` | Watch the browser while UI tests run |
| `npm run test:debug` | Step through a test with the Playwright Inspector |
| `npm run report` | Open the last HTML report |
| `npm run codegen` | Record actions on the site and see generated code |
| `npm run typecheck` | Check TypeScript types without running tests |

## Design decisions

- **Page Object Model**: pages hold locators and actions; tests hold assertions.
- **Custom fixtures** create page objects, so tests stay short and readable.
- **`data-test` attributes** are used as locators because they don't change with styling.
- **Log in once** (`storageState`) instead of logging in through the UI in every test.
- **API for test data**: tests set up data through the API and verify behaviour in the UI.
- **Tags**: `@smoke` runs on every pull request; the full suite runs on `main` and nightly.
- **No fixed waits**: Playwright's auto-waiting and web-first assertions only.

## CI runs against a Docker copy of the Toolshop
Because ClaudFlare blocks every run from Github

## Learning roadmap

Tick these off as you go. Commit after each one, so the Git history shows your progress.

- [ ] **Phase 1: TypeScript basics.** Read every file in `src/` and explain each line out loud.
- [ ] **Phase 2: Playwright basics.** Run the tests in UI mode. Break a locator on purpose and debug it with the Trace Viewer.
- [ ] **Phase 3: Framework.** Add `HomePage` and `CartPage` page objects. Automate CRT-04. Use `buildNewUser()` for a registration test.
- [ ] **Phase 4: Auth and state.** Automate LOG-04. Add an admin user with its own saved session.
- [ ] **Phase 5: API.** Tighten LOG-03 status codes. Add API cart methods and automate CRT-02 and CRT-03. Mock a request with `page.route()`.
- [ ] **Phase 6: Advanced.** Add Firefox, WebKit and mobile projects. Add a visual check and an accessibility scan.
- [ ] **Phase 7: CI/CD.** Push to GitHub, watch the pipeline, add sharding, publish the report.
- [ ] **Phase 8: Polish.** Add ESLint and Prettier, finish the checkout scenarios (CHK-01 to CHK-05), update this README.
