# Test Automation Strategy: Toolshop

<!--
  HOW TO USE THIS EXAMPLE
  The HTML comments like this one are learning notes. They don't show when
  GitHub renders the file. Read them, then delete them in your own version.
  Check every feature and rule below against the real site; some details
  here are assumptions for illustration.
-->

| | |
|---|---|
| **Application under test** | Toolshop: https://practicesoftwaretesting.com (UI) and its public REST API |
| **Author** | _Your name_ |
| **Last updated** | _YYYY-MM-DD_ |
| **Status** | Living document, reviewed at the end of each phase |

---

## 1. Purpose and scope

<!-- WHY: shows you know what this suite is for and what it isn't for.
     Interviewers look for a clear boundary. -->

This suite gives **fast, reliable regression feedback** on the business-critical
journeys of an online tool shop, and runs on every pull request and nightly.

**In scope**
- Customer journeys: registration, login, product search and filtering, cart, checkout
- API business rules: authentication, products, cart, invoices
- Cross-browser smoke tests (Chromium, Firefox, WebKit)

**Out of scope (and why)**

| Area | Reason |
|---|---|
| Exploratory testing of new features | Needs human judgement; done manually each sprint |
| Admin panel | Low customer impact; covered by a later phase |
| Real payment providers | Demo site has no real payments; payment step is verified as far as the UI allows |
| Performance / load testing | Separate tool (e.g. k6); not part of the functional suite |
| Visual "does it look good" review | Subjective; only stable key pages get screenshot comparison |

---

## 2. Risk assessment

<!-- WHY: this is the heart of the document. It explains WHY you automate
     what you automate. Risk = Impact (1-3) x Likelihood (1-3). -->

| # | User journey | Impact | Likelihood | Risk | Priority |
|---|---|:-:|:-:|:-:|:-:|
| J1 | Checkout (cart → address → payment → confirmation) | 3 | 3 | **9** | P1 |
| J2 | Login / logout | 3 | 2 | **6** | P1 |
| J3 | Add / update / remove cart items, totals | 3 | 2 | **6** | P1 |
| J4 | Registration | 2 | 2 | **4** | P2 |
| J5 | Search, filter by category/brand, sort | 2 | 2 | **4** | P2 |
| J6 | Product details page | 2 | 1 | **2** | P3 |
| J7 | Order history / invoices in account | 2 | 1 | **2** | P3 |
| J8 | Favourites | 1 | 1 | **1** | P3 |
| J9 | Contact form | 1 | 1 | **1** | Manual only |

**Scoring guide**
- **Impact:** 3 = blocks revenue or all users · 2 = degrades a main feature · 1 = cosmetic or minor
- **Likelihood:** 3 = complex or changes often · 2 = moderate · 1 = simple and stable

P1 is automated first and runs on every PR. P2 follows. P3 runs nightly only.

---

## 3. Test levels (test pyramid)

<!-- WHY: shows you don't push everything through the slow, brittle UI. -->

| Level | What it covers | Approx. share | Runs |
|---|---|:-:|---|
| **API** | Business rules, validation, permissions, calculations, test-data setup | ~60% | Every PR |
| **UI end-to-end** | Critical user journeys, proving the pieces work together | ~35% | Smoke on every PR, full nightly |
| **Visual / accessibility** | Home, product and checkout pages: screenshot and axe-core scan | ~5% | Nightly |
| Unit | Owned by developers; not part of this suite | n/a | n/a |

**Rule of thumb:** if a check doesn't need a browser, it belongs at API level.

---

## 4. Selected scenarios

<!-- WHY: each scenario traces back to a risk (J#) and a test-design
     technique. Every test has a reason to exist. -->

### J1: Checkout (P1)

| ID | Scenario | Level | Technique | Tag |
|---|---|---|---|---|
| CHK-01 | Logged-in customer buys one product and sees the order confirmation | UI | Happy path | @smoke |
| CHK-02 | Order created in CHK-01 appears in the invoice list | UI + API | End-to-end outcome | @regression |
| CHK-03 | Guest is asked to log in at checkout and continues after login | UI | State transition | @regression |
| CHK-04 | Billing address mandatory fields: each empty field blocks progress | UI | Equivalence partitioning (data-driven) | @regression |
| CHK-05 | Each payment method accepts valid input and rejects invalid input | API | Decision table | @regression |

### J2: Login (P1)

| ID | Scenario | Level | Technique | Tag |
|---|---|---|---|---|
| LOG-01 | Valid customer logs in and lands on the account page | UI | Happy path | @smoke |
| LOG-02 | Wrong password shows an error message | UI | Negative | @smoke |
| LOG-03 | Empty email / empty password / malformed email are rejected | API | Equivalence partitioning | @regression |
| LOG-04 | Session persists after page reload; logout ends it | UI | State transition | @regression |
| LOG-05 | Customer token cannot access admin-only endpoints | API | Security / permissions | @regression |

### J3: Cart (P1)

| ID | Scenario | Level | Technique | Tag |
|---|---|---|---|---|
| CRT-01 | Add product → cart badge and cart page show it | UI | Happy path | @smoke |
| CRT-02 | Quantity 1, max allowed, 0, negative, above max | API | Boundary value analysis | @regression |
| CRT-03 | Cart total = sum of (price × quantity) for several items | API | Calculation check | @regression |
| CRT-04 | Removing the last item shows an empty-cart state | UI | State transition | @regression |

### J4–J8 (P2/P3)

_Fill in the same way once the P1 scenarios are automated._

<!-- TIP: it's fine to leave this unfinished. It shows you work by priority. -->

---

## 5. Test data strategy

<!-- WHY: flaky tests usually come from shared or leftover data. -->

- **Every test creates the data it needs**, preferably through the API, and doesn't rely on other tests.
- **Unique values** (e.g. Faker emails with a timestamp) so tests can run in parallel.
- **Seeded demo accounts** are used read-only for login tests only.
- **Authentication:** log in once in a setup project and reuse `storageState`, so the login UI isn't repeated in every test.
- **Secrets** (passwords, tokens) come from environment variables or CI secrets, never from the code.

---

## 6. Environments and browsers

| Environment | Base URL | Used for |
|---|---|---|
| Demo (public) | https://practicesoftwaretesting.com | Default for local and CI runs |

| Browser / device | PR runs | Nightly |
|---|:-:|:-:|
| Chromium (desktop) | ✅ full | ✅ full |
| Firefox | | ✅ smoke |
| WebKit (Safari) | | ✅ smoke |
| Mobile emulation (Pixel / iPhone) | | ✅ smoke |

---

## 7. CI/CD integration

<!-- WHY: this links your strategy to the "CI/CD" part of job ads. -->

| Trigger | What runs | Target time |
|---|---|:-:|
| Pull request | `@smoke` and P1 API tests on Chromium | < 5 min |
| Merge to `main` | Full `@regression` on Chromium | < 15 min |
| Nightly schedule | Everything, all browsers, visual and accessibility checks | < 30 min |

- Tool: **GitHub Actions**, with tests sharded across parallel jobs
- On failure: HTML report, traces, screenshots and video are uploaded as build artifacts
- A failing `@smoke` test **blocks the merge**

---

## 8. Flaky-test policy

- No fixed waits (`waitForTimeout`); rely on Playwright's auto-waiting and web-first assertions.
- CI uses **1 retry**. A test that passes only on retry is reported as *flaky*, not *passed*.
- A flaky test is fixed within one week or tagged `@quarantine` and excluded from the merge gate, with a ticket.

---

## 9. Reporting and success metrics

<!-- WHY: shows you measure value, not just the number of tests. -->

We **do not** measure success by the number of tests. We track:
- **Risk coverage:** percentage of P1/P2 journeys with automated coverage
- **Pass rate and flaky rate** on `main` (target: flaky < 2%)
- **Feedback time:** PR pipeline duration
- **Escaped defects:** production bugs in areas that are already automated (each is a reason to add or improve a test)

---

## 10. Review and maintenance

- Revisit the risk table when a feature is added or changed significantly.
- Delete tests that no longer protect a real risk. Fewer good tests beat many weak ones.
- Keep this document in the repository and update it in the same PR as the tests.
