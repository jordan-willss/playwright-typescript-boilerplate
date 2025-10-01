import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: 0,
  workers: 1,
  reporter: 'html',
  timeout: 60_000, // Increases total time for test to run
  expect: {
    timeout: 10_000 // Sets timeout time for each action/assertion
  },
  use: {
    trace: 'on-first-retry',
    baseURL: 'https://playwright-playground-9d776.web.app',
    headless: false, // Set this to true to NOT show browser when running test
    launchOptions: {
      slowMo: 250, // Delay between actions and assertions in milliseconds
    },
    testIdAttribute: "data-test"
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    }
  ]
});
