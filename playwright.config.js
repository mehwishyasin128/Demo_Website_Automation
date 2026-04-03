const { defineConfig, devices } = require('@playwright/test');
const path = require('path');

const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
const reportDir = path.join('playwright-report', `report-${timestamp}`);

module.exports = defineConfig({
  testDir: './automation_scripts/tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: [
    ['./utils/customReporter.js'],
    ['html', { 
      outputFolder: reportDir,
      open: 'never',
    }],
    ['list'],
    ['json', { outputFile: path.join(reportDir, 'report.json') }],
  ],
  use: {
    baseURL: 'https://www.toolsqa.com',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    actionTimeout: 15000,
    navigationTimeout: 30000,
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
});
