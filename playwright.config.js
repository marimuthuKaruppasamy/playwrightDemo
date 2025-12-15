// @ts-check
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  timeout: 10000,
  expect: {
    timeout: 3000,           // Assertion timeout (default is 5s)
  },
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  //retries: process.env.CI ? 2 : 0,
  //retries:2,
  workers: process.env.CI ? 1 : undefined,
  reporter: [['html'],['allure-playwright']],

  use: {
    // ⭐ GLOBAL SETTINGS FOR ALL BROWSERS

    /*use: {
    actionTimeout: 3000,     // Timeout for click, type, etc.
    navigationTimeout: 5000, // Timeout for navigation
  },*/

    // Viewport
    viewport: { width: 1366, height: 768 },

    // Screenshot only on failure
    screenshot: 'only-on-failure',

    // Video only when test fails
    video: 'retain-on-failure',

    // Trace on failure
    trace: 'retain-on-failure',

    // Optional
    headless: false,
  },

  projects: [
    {
      name: 'chromium',
      use: { 
        ...devices['Desktop Chrome'],
        viewport: { width: 1366, height: 768 },
        screenshot:"on",
        video:"on",
        trace:"on"
      },
    },
    {
      name: 'firefox',
      use: { 
        ...devices['Desktop Firefox'],
        viewport: { width: 1366, height: 768 }
      },
    },
    {
      name: 'webkit',
      use: { 
        ...devices['Desktop Safari'],
        viewport: { width: 1366, height: 768 }
      },
    },
  ],
});