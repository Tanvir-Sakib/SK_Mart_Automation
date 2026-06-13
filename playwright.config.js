import { defineConfig, devices } from '@playwright/test';
import dotenv from 'dotenv';

dotenv.config({ path: `.env.${process.env.ENV || 'staging'}` });

export default defineConfig({

  testDir: './tests',
  timeout: 30 * 1000,
  expect: { timeout: 5000 },
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 1,
  workers: process.env.CI ? 2 : undefined,

  reporter: [
    ['html'],
    ['list']
  ],

  use: {
    baseURL: process.env.BASE_URL,
    viewport: { width: 1440, height: 900 },
    headless: true,
    ignoreHTTPSErrors: true,
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    trace: 'on-first-retry',
    actionTimeout: 10000,
    navigationTimeout: 30000,
  },

  projects: [

    // Runs first — logs in as user and admin, writes auth state files.
    // retries: 2 handles transient Vercel cold-start failures without aborting the suite.
    {
      name: 'setup',
      testDir: './auth',
      testMatch: /global\.setup\.js/,
      retries: 2,
    },

    // All regular tests — starts each test already authenticated as user
    {
      name: 'chromium',
      use: {
        ...devices['Desktop Chrome'],
        storageState: './auth/user.json',
      },
      dependencies: ['setup'],
      testIgnore: '**/admin/**',
    },

    // Admin tests — starts each test already authenticated as admin
    {
      name: 'admin',
      use: {
        ...devices['Desktop Chrome'],
        storageState: './auth/admin.json',
      },
      dependencies: ['setup'],
      testMatch: '**/admin/**',
    },

  ],

  outputDir: 'test-results/',

});
