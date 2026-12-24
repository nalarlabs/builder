import { defineConfig, devices } from '@playwright/test'

// The whole path in a real browser: sign up, choose a look, edit, add a product, publish, open the store.
// Runs its own copies of both apps on other ports, with the throwaway database and photos in a local folder.
const laptop = { viewport: { width: 1440, height: 900 } }, phone = { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true, deviceScaleFactor: 2 }
export default defineConfig({
  testDir: 'tests/e2e',
  timeout: 45_000,
  expect: { timeout: 10_000 },
  workers: 2,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? [['list'], ['html', { open: 'never' }]] : 'list',
  use: { baseURL: 'http://localhost:3100', locale: 'en-US', timezoneId: 'Asia/Bangkok', screenshot: 'only-on-failure', trace: 'retain-on-failure', actionTimeout: 8_000, navigationTimeout: 20_000 },
  webServer: { command: 'node tests/e2e/serve.mjs', url: 'http://localhost:3100/signin', timeout: 180_000, reuseExistingServer: !process.env.CI, gracefulShutdown: { signal: 'SIGTERM', timeout: 5000 } },
  projects: [
    { name: 'chrome-laptop', use: { ...devices['Desktop Chrome'], ...laptop } },
    { name: 'chrome-phone', use: { ...devices['Desktop Chrome'], ...phone } },
    { name: 'webkit-laptop', use: { ...devices['Desktop Safari'], ...laptop } },
    { name: 'webkit-phone', use: { ...devices['iPhone 14'], ...phone } },
  ],
})
