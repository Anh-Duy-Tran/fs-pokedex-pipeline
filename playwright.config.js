const { defineConfig } = require('@playwright/test')

module.exports = defineConfig({
  testDir: './e2e-tests',
  globalTimeout: 15 * 60 * 1000,
  use: {
    baseURL: 'http://127.0.0.1:8080'
  },
  webServer: {
    command: 'npm start -- --no-open',
    url: 'http://127.0.0.1:8080',
    reuseExistingServer: !process.env.CI,
    timeout: 120 * 1000
  }
})
