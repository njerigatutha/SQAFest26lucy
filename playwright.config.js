// @ts-check
import { defineConfig, devices } from '@playwright/test';
import dotenv from 'dotenv';
const env = process.env.ENV || 'test';
const isCI = process.env.CI
if (!isCI) {
  dotenv.config({ path: `.env.${env}` });
}

/**
 * Read environment variables from file.
 * https://github.com/motdotla/dotenv
 */

// import path from 'path';
// dotenv.config({ path: path.resolve(__dirname, '.env') });

/**
 * @see https://playwright.dev/docs/test-configuration
 */
export default defineConfig({
  testDir: './src',
  /* Run tests in files in parallel */
  fullyParallel: true,
  /* Fail the build on CI if you accidentally left test.only in the source code. */
  forbidOnly: !!process.env.CI,
  /* Retry on CI only */
  retries: process.env.CI ? 2 : 0,
  /* Opt out of parallel tests on CI. */
  workers: process.env.CI ? 1 : undefined,
  /* Reporter to use. See https://playwright.dev/docs/test-reporters */
  reporter: [
    ['list'],
    ['junit',
      {
        outputFile: 'test-results/junit.xml',
        includeTestAnnotations: true
      }
    ],
    ['html', {
      outputFolder: 'playwright-report',open: 'never'
    }]
  ],
 
  outputDir: 'test-results/',

  use: {
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },

  /* Configure projects for major browsers */
  projects: [
    {
      name: 'api',
      testMatch: /api\/tests\/.*\.spec\.js/,
      fullyParallel: false,
      workers: 1,
      use: {
        baseURL: process.env.API_BASE_URL,
      },
    },
  ],

  /* Run your local dev server before starting the tests */
  // webServer: {
  //   command: 'npm run start',
  //   url: 'http://localhost:3000',
  //   reuseExistingServer: !process.env.CI,
  // },
});

