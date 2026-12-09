import { test as setup, expect } from '../../src/fixtures';
import { customer } from '../../src/data/users';
import { CUSTOMER_STATE } from '../../playwright.config';

/**
 * Runs once before the UI tests (see `dependencies` in playwright.config.ts).
 * Logs in through the UI and saves cookies + localStorage to a file,
 * so UI tests start already logged in instead of repeating the login steps.
 */
setup('log in as customer', async ({ page, loginPage }) => {
  await loginPage.open();
  await loginPage.login(customer.email, customer.password);
  await expect(page).toHaveURL(/\/account/);

  await page.context().storageState({ path: CUSTOMER_STATE });
});
