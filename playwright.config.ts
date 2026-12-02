
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',

  fullyParallel: true,

  forbidOnly: !!process.env.CI,

  retries: process.env.CI ? 2 : 0,

  workers: process.env.CI ? 1 : undefined,

  reporter: 'html',

  use: {
    trace: 'on-first-retry',

    // Run visibly on your computer, headlessly on GitHub Actions
    headless: !!process.env.CI,

    // Slow down browser actions locally
    launchOptions: {
      slowMo: process.env.CI ? 0 : 1000,
    },
  },

  projects: [
    {
      name: 'chromium',
      use: {
        ...devices['Desktop Chrome'],
      
      },
    },
  ],
});
