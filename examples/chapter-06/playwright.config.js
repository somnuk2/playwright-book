const path = require('node:path');
const { defineConfig, devices } = require('@playwright/test');
const { default: baseConfig } = require('../../playwright.config.ts');

module.exports = defineConfig({
  ...baseConfig,
  testDir: './tests',
  outputDir: './test-results',
  reporter: [
    ['html', { open: 'never', outputFolder: path.join(__dirname, 'playwright-report') }],
    ['list']
  ],
  forbidOnly: !!process.env.CI,
  use: { ...baseConfig.use, trace: 'retain-on-failure' },
  webServer: {
    ...baseConfig.webServer,
    cwd: path.resolve(__dirname, '../..')
  },
  projects: [
    ...baseConfig.projects,
    { name: 'mobile-safari', use: { ...devices['iPhone 12'] } }
  ]
});
