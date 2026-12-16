import { defineConfig, devices } from '@playwright/test';
import dotenv from 'dotenv';

// Load environment variables
dotenv.config();

export default defineConfig({

  // Test execution configuration
  testDir: './tests',
  timeout: 30 * 1000,
  fullyParallel: false,
  forbidOnly: !!process.env.CI,
   workers: 1,
  // Retry and worker configuration
  retries: process.env.CI ? 2 : 0,
  

  // Report configuration
  reporter: [
    ['list'],

    ['html', {
      open: 'never',
      outputFolder: 'reports/html'
    }],

    ['junit', {
      outputFile: 'reports/results.xml'
    }],

    ['./utils/CustomReporter.ts'],

    ['allure-playwright', {
      outputFolder: 'allure-results'
    }]
  ],

  // Common browser configuration
  use: {

    baseURL: process.env.WEB_APP_URL,

    trace: 'on-first-retry',

    screenshot: 'only-on-failure',

    video: 'retain-on-failure',

    headless: !!process.env.CI,

    viewport: {
      width: 1280,
      height: 720
    },

    ignoreHTTPSErrors: true,

    permissions: ['geolocation']

  },

  // Tag-based execution
  grep: /@master/,

  // Cross-browser configuration
  projects: [

    {
      name: 'chromium',
      use: {
        ...devices['Desktop Chrome'],
        viewport: { width: 1280, height: 720 }
      }
    },

    /*
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] }
    },

    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] }
    }
    */

  ]

});