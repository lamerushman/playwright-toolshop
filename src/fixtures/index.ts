import { test as base } from '@playwright/test';
import { env } from '../config/env';
import { LoginPage } from '../pages/LoginPage';
import { AccountPage } from '../pages/AccountPage';
import { ProductPage } from '../pages/ProductPage';
import { ToolshopApi } from '../api/ToolshopApi';

/**
 * Custom fixtures: Playwright creates these objects for each test that asks for them.
 * A test just writes `async ({ loginPage }) => ...` instead of `new LoginPage(page)`.
 */
type Fixtures = {
  loginPage: LoginPage;
  accountPage: AccountPage;
  productPage: ProductPage;
  api: ToolshopApi;
};

export const test = base.extend<Fixtures>({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  accountPage: async ({ page }, use) => {
    await use(new AccountPage(page));
  },
  productPage: async ({ page }, use) => {
    await use(new ProductPage(page));
  },
  api: async ({ request }, use) => {
    await use(new ToolshopApi(request, env.apiUrl));
  },
});

// Re-export expect so tests import everything from one place
export { expect } from '@playwright/test';
