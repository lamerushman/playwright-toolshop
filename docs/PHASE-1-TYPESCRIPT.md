# Phase 1: TypeScript Basics (detailed plan)

**Goal:** by the end you can read every file in `src/` and `tests/`, explain each line,
and write small classes and async functions without looking things up.

**Time:** 11 sessions of about 1–1.5 hours (roughly 2 weeks).
Every session follows the same pattern:

1. **Learn:** read the short explanation and the linked page (15–20 min)
2. **Try:** type the small examples yourself and change them (15 min)
3. **Exercise:** write the exercise file *without copying* (30–45 min)
4. **Self-check:** answer the questions out loud. If you can't, re-read
5. **Commit:** one commit per session

**Rules**
- **Type the code, don't copy-paste it.** Your fingers learn the syntax.
- **Read every red error underline** before fixing it. Hover over it to see the message.
- **Hover over variables** in VS Code to see their type. It's the fastest way to learn types.
- Stuck for more than 20 minutes? Write down what you tried and ask (me, or the docs).

**Main references**
- [TypeScript Handbook](https://www.typescriptlang.org/docs/handbook/intro.html): "The Basics", "Everyday Types", "Classes"
- [javascript.info](https://javascript.info): the best free JavaScript tutorial (TypeScript is JavaScript + types)
- [TypeScript Playground](https://www.typescriptlang.org/play): try code in the browser

---

## Session 0: Setup (30 min)

**Do**
1. Create a branch: `git checkout -b phase-1-typescript`
2. Install a tool that runs TypeScript files directly:
   ```bash
   npm install --save-dev tsx
   ```
3. Create a folder `playground/` in the project root
4. Add the folder to type checking. In `tsconfig.json`, change `include` to:
   ```json
   "include": ["src/**/*.ts", "tests/**/*.ts", "playground/**/*.ts", "playwright.config.ts"]
   ```
5. Create `playground/00-hello.ts`:
   ```ts
   const name: string = 'Toolshop';
   console.log(`Hello, ${name}!`);
   ```
6. Run it:
   ```bash
   npx tsx playground/00-hello.ts
   ```
7. Now break it: change `'Toolshop'` to `42`. See the red underline in VS Code, then run
   `npm run typecheck` and read the error.

**VS Code shortcuts to learn today**

| Shortcut (Windows / Mac) | Does |
|---|---|
| Hover with the mouse | Shows a variable's type and errors |
| F12 | Go to definition |
| Ctrl+Space (both) | Show autocomplete suggestions (they also appear as you type) |
| Ctrl+` / Cmd+` | Open the terminal |
| Ctrl+/ / Cmd+/ | Comment or uncomment a line |

**Commit:** `Add TypeScript playground setup`

---

## Session 1: Variables and basic types

**Learn**
```ts
const site = 'Toolshop';       // const: can't be reassigned. Use it by default
let attempts = 0;              // let: can change
attempts = attempts + 1;

const price: number = 9.99;    // explicit type
const inStock = true;          // type inferred as boolean. Hover to check

const tags: string[] = ['hand tools', 'hammer'];   // array of strings

let status: 'passed' | 'failed' | 'skipped';       // union of literal values
status = 'passed';
// status = 'broken';  // ❌ error: not one of the allowed values

let anything: any = 5;         // any: turns type checking OFF. Avoid it
let unknownValue: unknown;     // unknown: safe version of any; must check before use
```
Read: Handbook → [Everyday Types](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html) (up to "Type Aliases")

**Exercise:** `playground/01-basics.ts`
1. Declare variables for one test run: suite name (string), number of tests (number),
   is CI run (boolean), browsers (array of strings: chromium, firefox, webkit)
2. Declare `let result` that may only be `'passed' | 'failed' | 'flaky'`. Assign each value,
   then try an invalid one and read the error
3. Print one line using a template string:
   `Suite "Login" ran 5 tests on 3 browsers (CI: true)`
4. Try reassigning a `const`. Read the error

**Self-check**
- When do you use `const` and when `let`?
- What's type inference? Where did you see it today?
- Why is `any` dangerous in a test framework?

**Commit:** `Phase 1: basic types`

---

## Session 2: Objects, interfaces and type aliases

**Learn**
```ts
interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  description?: string;        // ? = optional property
  readonly sku: string;        // readonly = can't change after creation
}

type Role = 'admin' | 'customer';   // type alias: a name for a type

interface User {
  email: string;
  password: string;
  role: Role;
}

const hammer: Product = { id: '1', name: 'Claw Hammer', price: 12.5, category: 'Hammer', sku: 'H-01' };
console.log(hammer.name);
```
Read: Handbook → [Object Types](https://www.typescriptlang.org/docs/handbook/2/objects.html)

**Exercise:** `playground/02-objects.ts`
1. Write the `Product` interface above (from memory)
2. Create an array `products: Product[]` with **5 products** in 2–3 categories
   (open the Toolshop site and use real names and prices)
3. Write a `User` interface and a `Role` type. Create one admin and one customer
4. Try: leave out a required property; add an unknown property; change a `readonly` one.
   Read each error
5. Print the second product's name and the admin's email

**Self-check**
- What does `?` mean on a property? And `readonly`?
- `interface` vs `type`: when would you use each? (Short answer: `interface` for object shapes,
  `type` for unions like `'admin' | 'customer'`. Both work for objects.)
- Where are interfaces used in this project? (Hint: search for `interface` with Ctrl+Shift+F)

**Commit:** `Phase 1: objects and interfaces`

---

## Session 3: Functions

**Learn**
```ts
// Parameter types and return type
function formatPrice(price: number): string {
  return `$${price.toFixed(2)}`;
}

// Optional and default parameters
function greet(name: string, greeting = 'Hello', punctuation?: string): string {
  return `${greeting}, ${name}${punctuation ?? ''}`;
}

// Arrow function: same thing, shorter syntax (used everywhere in Playwright)
const isExpensive = (price: number): boolean => price > 100;

// A function that takes another function (a "callback")
function runTwice(action: () => void): void {
  action();
  action();
}
runTwice(() => console.log('click'));

// Throwing an error for invalid input
function divide(a: number, b: number): number {
  if (b === 0) throw new Error('Cannot divide by zero');
  return a / b;
}
```
Read: Handbook → [More on Functions](https://www.typescriptlang.org/docs/handbook/2/functions.html) (first half)

**Exercise:** `playground/03-functions.ts` (import or copy your `Product` interface)
1. `formatPrice(price: number): string` → `formatPrice(5)` returns `"$5.00"`
2. `applyDiscount(price: number, percent: number): number`. Throws an error if percent
   is below 0 or above 100. **Use your tester's brain:** what are the boundary values?
   Call it with 0, 100, -1, 101 and wrap the bad calls in `try { } catch (e) { console.log(...) }`
3. `describeProduct(product: Product, currency = '$'): string`
   → `"Claw Hammer (Hammer): $12.50"`
4. Rewrite function 1 as an arrow function
5. `retry(action: () => boolean, times: number): boolean`. Calls `action` up to `times`
   times and returns `true` as soon as it returns `true`. (This is how test retries work)

**Self-check**
- What's the difference between a function declaration and an arrow function? (For now: syntax)
- What does a `void` return type mean?
- What happens to the code after `throw`?

**Commit:** `Phase 1: functions`

---

## Session 4: Array methods (you'll use these in tests constantly)

**Learn**
```ts
const prices = [12.5, 3.99, 45, 7.25];

prices.map(p => p * 2);                    // new array, each item transformed
prices.filter(p => p < 10);                // new array, only items that match
prices.find(p => p > 40);                  // first match, or undefined
prices.some(p => p > 40);                  // true if at least one matches
prices.every(p => p > 0);                  // true if all match
prices.reduce((sum, p) => sum + p, 0);     // combine into one value (here: a total)

const sorted = [...prices].sort((a, b) => a - b);  // ⚠️ sort() changes the original array,
                                                   // so copy it first with [...prices]
for (const price of prices) { console.log(price); } // loop over items
```
Read: [javascript.info: Array methods](https://javascript.info/array-methods)

**Exercise:** `playground/04-arrays.ts` (use your 5 products)
1. `getNames(products)` → array of names
2. `cheapest(products)` → the cheapest product
3. `underPrice(products, max)` → products cheaper than `max`
4. `totalPrice(products)` → sum of all prices (use `reduce`)
5. `byCategory(products, category)` → products in that category
6. `hasProductOver(products, price)` → boolean (use `some`)
7. **`isSortedAscending(numbers: number[]): boolean`**. Returns true if the numbers go up.
   **Keep this one:** you'll use exactly this logic in Phase 2 to test the "sort by price" feature
8. Print the results of each function and check them by hand

**Self-check**
- `find` vs `filter`: what does each return when nothing matches?
- Why copy an array before `sort()`?
- Which method would you use to check that *all* search results contain "hammer"?

**Commit:** `Phase 1: array methods`

---

## Session 5: Classes

**Learn**
```ts
class Counter {
  private count = 0;                         // private: only usable inside the class

  constructor(public readonly name: string) {}  // "parameter property": creates this.name

  increment(by = 1): void {
    if (by <= 0) throw new Error('by must be positive');
    this.count += by;
  }

  get value(): number {                      // getter: read like a property, counter.value
    return this.count;
  }
}

const clicks = new Counter('clicks');
clicks.increment();
clicks.increment(2);
console.log(clicks.name, clicks.value);      // clicks 3
// clicks.count = 10;  // ❌ error: private
```
Read: Handbook → [Classes](https://www.typescriptlang.org/docs/handbook/2/classes.html) (up to "Inheritance")

**Exercise:** `playground/05-cart.ts`: a shopping cart, like the real one in the Toolshop
1. `class Cart` with a private list of items, where an item is `{ product: Product; quantity: number }`
2. Methods:
   - `add(product, quantity = 1)`. Throws an error if quantity ≤ 0. Adding the same product twice
     increases its quantity instead of adding a second line
   - `remove(productId)`
   - `total(): number`
   - `isEmpty(): boolean`
   - getter `itemCount`: the total number of items (sum of quantities)
3. Test your class with `console.log`: add 2 products, add one again, remove one, check the totals.
   **Think like a tester:** what edge cases should you try? (Empty cart total? Removing something
   that isn't there? Quantity 0?)

**Self-check**
- What does `new` do? What's `this`?
- What does `constructor(private readonly page: Page) {}` create? (You'll see it in `src/pages`)
- `private` vs `public` vs `readonly`?

**Commit:** `Phase 1: Cart class`

---

## Session 6: Inheritance and abstract classes (= how page objects work)

**Learn**
```ts
abstract class Notification {
  abstract readonly channel: string;          // each child MUST define this

  constructor(protected readonly message: string) {}  // protected: usable in child classes

  send(): void {
    console.log(`[${this.channel}] ${this.format()}`);
  }

  protected format(): string {
    return this.message;
  }
}

class EmailNotification extends Notification {
  readonly channel = 'email';
}

class SmsNotification extends Notification {
  readonly channel = 'sms';
  protected format(): string {                // override: replace the parent's version
    return this.message.slice(0, 20);
  }
}

new EmailNotification('Your order has shipped').send();
// new Notification('x');  // ❌ error: can't create an abstract class
```

**Exercise:** `playground/06-pages.ts`: page objects *without a browser*
1. `abstract class BasePage` with `abstract readonly path: string`, a constructor taking
   `baseUrl: string`, and a method `open()` that prints `Opening https://.../auth/login`
2. `class LoginPage extends BasePage` with `path = '/auth/login'` and a method
   `login(email, password)` that prints `Typing ... into email field` and so on
3. `class ProductPage extends BasePage` with a method `openById(id)` that changes the path
4. Create both pages and call their methods
5. **Now open `src/pages/BasePage.ts`, `LoginPage.ts` and `ProductPage.ts`** and compare them
   with yours. Write 3 differences in comments at the bottom of your file

**Self-check**
- Why is `BasePage` abstract?
- What does `super(page)` do in `LoginPage`'s constructor?
- What should go in a base page, and what shouldn't?

**Commit:** `Phase 1: inheritance and page object simulation`

---

## Session 7: Modules (import / export)

**Learn**
```ts
// playground/models/product.ts
export interface Product { id: string; name: string; price: number; category: string; }
export const VAT_RATE = 0.21;

// playground/07-modules.ts
import { Product, VAT_RATE } from './models/product';
```
- **Named exports** (`export interface ...`) are imported with `{ }`. This project only uses named exports
- `export default` exists too; you'll meet it in `playwright.config.ts`
- `import 'dotenv/config'` imports a file just for its side effect (loading `.env`)

**Exercise**
1. Move `Product` and `User` into `playground/models/` and export them
2. Move your array functions from session 4 into `playground/utils/products.ts` and export them
3. In `playground/07-modules.ts`, import and use them
4. Delete the duplicate interfaces from your older files and import them instead.
   Run `npm run typecheck` to make sure everything still compiles

**Self-check**
- Why split code into files? (Think: page objects, one per file)
- Open `src/fixtures/index.ts`: what does it import, and what does it export?

**Commit:** `Phase 1: modules`

---

## Session 8: Async, Promises and await (the most important session)

**Why it matters:** *every* Playwright action talks to a browser, which takes time.
Each action returns a **Promise** ("I'll finish later"). `await` means "wait here until it's done".
Forgetting `await` is the most common Playwright bug.

**Learn**
```ts
// A function that finishes later
function delay(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function clickButton(name: string): Promise<string> {
  await delay(500);                     // pretend the browser is slow
  return `${name} clicked`;
}

async function main(): Promise<void> {
  const result = await clickButton('Login');   // waits 500 ms, then continues
  console.log(result);

  // Several things at once: wait for all of them
  const results = await Promise.all([clickButton('A'), clickButton('B')]);
  console.log(results);

  // Errors in async code: try/catch works with await
  try {
    await failingAction();
  } catch (error) {
    console.log('Caught:', (error as Error).message);
  }
}

async function failingAction(): Promise<void> {
  await delay(100);
  throw new Error('Element not found');
}

main();
```
Read: [javascript.info: Promises, async/await](https://javascript.info/async) (chapters 1–3 and "Async/await")

**Exercise:** `playground/08-async.ts`
1. Type the example above and run it. Note the order of the output lines
2. **The missing-await experiment:** remove `await` from `const result = await clickButton('Login')`.
   What does it print now? Why? Write the answer in a comment
3. Write `async function fakeLogin(email: string, password: string): Promise<boolean>` that waits
   300 ms and returns `true` only for your test customer's credentials
4. Write `async function waitUntil(check: () => boolean, timeoutMs: number): Promise<void>` that checks
   every 100 ms and throws `Error('Timed out')` after `timeoutMs`.
   **This is the idea behind Playwright's auto-waiting**
5. **Real API call:** fetch products from the Toolshop API and print their names and prices:
   ```ts
   const response = await fetch('https://api.practicesoftwaretesting.com/products');
   const body = await response.json();
   ```
   Then print `response.status` too. Use your `Product` interface for the result

**Self-check**
- What's a Promise? What three states can it be in?
- What does `async` change about a function's return type?
- What happens when you forget `await` before a Playwright action like `click()`?
- `Promise.all` vs awaiting one by one?

**Commit:** `Phase 1: async and await`

---

## Session 9: Capstone: build your own mini test runner

This puts everything together, and shows you how Playwright works on the inside.

**Exercise:** `playground/09-mini-runner.ts`. Make this code at the bottom of the file work:
```ts
test('total of two products', async () => {
  const cart = new Cart();
  cart.add(hammer, 2);
  expect(cart.total()).toBe(25);
});

test('empty cart is empty', async () => {
  expect(new Cart().isEmpty()).toBe(true);
});

test('this one should fail', async () => {
  expect(formatPrice(5)).toBe('$5');
});

run();
```
Expected output:
```
✅ total of two products
✅ empty cart is empty
❌ this one should fail: expected "$5" but received "$5.00"

2 passed, 1 failed
```

**Hints** (try without them first)
- `test(name, fn)` doesn't run anything; it stores `{ name, fn }` in an array
- `expect(actual)` returns an object (or a class instance) with a method `toBe(expected)`
  that throws an `Error` when the values differ
- `run()` is `async`: it loops over the stored tests, `await`s each one inside `try/catch`,
  prints ✅ or ❌, and counts the results
- Bonus: add `toBeGreaterThan(n)` and `toContain(text)`; add `test.skip`

**Self-check**
- Why must `run()` `await` each test?
- How is a failed assertion "reported" to the runner? (Answer: by throwing an error)
- You've now built `test`, `expect` and a runner. What does Playwright add on top?
  (Browsers, fixtures, auto-waiting, parallel runs, retries, reports, traces …)

**Commit:** `Phase 1: mini test runner capstone`

---

## Session 10: Read the real framework

**Syntax you'll find in this project**

| Syntax | Example in the project | Meaning |
|---|---|---|
| `${...}` in backticks | `` `${this.apiUrl}/products` `` | Template string |
| `?? ` | `process.env[name] ?? fallback` | Use the right side if the left is `null`/`undefined` |
| `!!` | `!!process.env.CI` | Turn any value into `true`/`false` |
| `cond ? a : b` | `process.env.CI ? 1 : 0` | Short if/else (ternary) |
| `...` | `{ ...devices['Desktop Chrome'], storageState }` | Spread: copy all properties into a new object |
| `as` | `body.data[0] as Product` | Tell TypeScript "trust me, it's this type" |
| `<...>` | `base.extend<Fixtures>(...)` | Generics: a type passed as a parameter |
| `{ a, b }` in parameters | `async ({ page, loginPage }) => ...` | Destructuring: take properties out of an object |
| `export default` | `export default defineConfig(...)` | The file's main export |

**Exercise**
1. Open each file below and **add a comment above every block in your own words**
   (do this on your branch; you can remove the comments before merging if you like):
   - `src/config/env.ts`
   - `src/pages/LoginPage.ts`
   - `src/api/ToolshopApi.ts`
   - `src/fixtures/index.ts` (hardest: what is `use`, and when does it run?)
   - `playwright.config.ts`
   - `tests/ui/login.spec.ts`
2. Explain, out loud or in writing, how a test gets its `loginPage`: from `test(...)` →
   fixtures → `new LoginPage(page)`
3. Find every `await` in `tests/` and `src/`. For each one, say what would break without it

**Final Phase 1 check:** answer all these without notes
- `let` vs `const`; `interface` vs `type`; `any` vs `unknown`
- What `private`, `protected` and `readonly` mean
- What `constructor(protected readonly page: Page) {}` creates
- What `abstract` means and why `BasePage` uses it
- What a Promise is, what `async`/`await` do, and what happens without `await`
- `map` vs `filter` vs `find` vs `reduce`
- How your mini test runner works, and how Playwright's runner is similar

**Commit:** `Phase 1: annotate framework code`. Then **open a pull request** from
`phase-1-typescript` to `main`, check CI is green, and merge it. 🎉

---

## When you finish

Send me the code from sessions 4, 5, 8 and 9. I'll review it the way a team lead would
and give you feedback before you start Phase 2.
