import { test, expect } from '../../src/fixtures';
import { customer } from '../../src/data/users';

// Login tests must start LOGGED OUT, so reset the saved session for this file
test.use({ storageState: { cookies: [], origins: [] } });

// Scenario IDs (LOG-01 ...) come from docs/TEST-STRATEGY.md, section 4
test.describe('Login', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.open();
  });

  test('LOG-01 valid customer logs in and lands on account page', { tag: '@smoke' }, async ({ page, loginPage, accountPage }) => {
    await loginPage.login(customer.email, customer.password);

    // Web-first assertions wait automatically until the condition is true (or time out)
    await expect(page).toHaveURL(/\/account/);
    await expect(accountPage.pageTitle).toHaveText('My account');
    await expect(accountPage.userMenu).toBeVisible();
  });

  test('LOG-02 wrong password shows an error message', { tag: '@smoke' }, async ({ page, loginPage }) => {
    await loginPage.login(customer.email, 'wrong-password');

    await expect(loginPage.errorMessage).toHaveText('Invalid email or password');
    await expect(page).toHaveURL(/\/auth\/login/);
  });

  // TODO (Phase 4): LOG-04 session persists after reload; logout ends it
});
