import { faker } from '@faker-js/faker';
import { env } from '../config/env';

/** Existing demo account: use read-only, for login tests. */
export const customer = env.customer;

/**
 * Builds a brand-new, unique user for registration tests.
 * Unique data lets tests run in parallel without clashing.
 * TODO (Phase 3): check the real registration form and add the missing fields.
 */
export function buildNewUser() {
  return {
    firstName: faker.person.firstName(),
    lastName: faker.person.lastName(),
    email: `pw.${Date.now()}.${faker.string.alphanumeric(5)}@example.com`.toLowerCase(),
    password: `Pw!${faker.string.alphanumeric(10)}9a`,
  };
}
