import { defineConfig, devices } from '@playwright/test';
import { env } from './src/config/env';

// Where the logged-in session is saved by tests/setup/auth.setup.ts
export const CUSTOMER_STATE = 'playwright/.auth/customer.json';

export default defineConfig({
  testDir: './tests',

  // Run test files in parallel, and tests inside a file in parallel too
  fullyParallel: true,

  // Fail the CI build if someone accidentally left `test.only` in the code
  forbidOnly: !!process.env.CI,

  // Retry once on CI only. A test that passes on retry is reported as "flaky"
  retries: process.env.CI ? 1 : 0,

  // CI machines are small: use fewer parallel workers there
  workers: process.env.CI ? 2 : undefined,

  // HTML report always; on CI also print one line per test into the log
  reporter: process.env.CI ? [['html', { open: 'never' }], ['list']] : [['html', { open: 'never' }]],

  // Settings shared by every test
  use: {
    baseURL: env.baseUrl,          // lets you write page.goto('/auth/login')
    testIdAttribute: 'data-test',  // Toolshop uses data-test="..." instead of data-testid
    trace: 'on-first-retry',       // record a trace when a test is retried: open it in Trace Viewer
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },

  // A "project" is a named group of tests with its own settings
  projects: [
    // 1. Logs in once and saves the session for the UI tests
    { name: 'setup', testDir: './tests/setup', testMatch: /.*\.setup\.ts/ },

    // 2. API tests: no browser needed, so they are fast
    {
      name: 'api',
      testDir: './tests/api',
      use: { baseURL: env.apiUrl },
    },

    // 3. UI tests in Chromium, starting already logged in
    {
      name: 'chromium',
      testDir: './tests/ui',
      dependencies: ['setup'],
      use: { ...devices['Desktop Chrome'], storageState: CUSTOMER_STATE },
    },

    // TODO (Phase 6): add Firefox, WebKit and mobile projects, e.g.
    // { name: 'firefox', testDir: './tests/ui', dependencies: ['setup'],
    //   use: { ...devices['Desktop Firefox'], storageState: CUSTOMER_STATE } },
  ],
});
