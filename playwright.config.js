// @ts-check
'use strict';

const { defineConfig, devices } = require('@playwright/test');

const PORT = 4173;
const baseURL = process.env.BASE_URL || `http://localhost:${PORT}`;

module.exports = defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? [['list'], ['html', { open: 'never' }]] : 'list',
  use: {
    baseURL,
    trace: 'on-first-retry'
  },
  // Keď je nastavené BASE_URL (napr. smoke test proti nasadenej GitHub Pages
  // URL v M3), testuje sa priamo proti živej stránke a lokálny server sa
  // nespúšťa.
  webServer: process.env.BASE_URL
    ? undefined
    : {
        command: 'node scripts/static-server.js',
        url: baseURL,
        reuseExistingServer: !process.env.CI,
        timeout: 10_000
      },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] }
    }
  ]
});
