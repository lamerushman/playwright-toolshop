import { test, expect } from '../../src/fixtures';
import { customer } from '../../src/data/users';

test.describe('Auth API', () => {
  test('valid credentials return an access token', { tag: '@smoke' }, async ({ api }) => {
    const response = await api.login(customer.email, customer.password);

    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body.access_token).toBeTruthy();
  });

  // LOG-03: one test definition, many data rows (equivalence partitioning)
  const invalidLogins = [
    { case: 'empty email', email: '', password: customer.password },
    { case: 'empty password', email: customer.email, password: '' },
    { case: 'malformed email', email: 'not-an-email', password: customer.password },
    { case: 'wrong password', email: customer.email, password: 'wrong-password' },
  ];

  for (const data of invalidLogins) {
    test(`LOG-03 login is rejected: ${data.case}`, async ({ api }) => {
      const response = await api.login(data.email, data.password);

      // TODO: run once, check the real status codes (e.g. 401 vs 422) and assert them exactly
      expect(response.status()).toBeGreaterThanOrEqual(400);
      expect(response.status()).toBeLessThan(500);
    });
  }
});
