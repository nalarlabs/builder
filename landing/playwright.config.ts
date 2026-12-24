import { defineConfig } from '@playwright/test'

// Builds the page and checks the built files, in Chrome and WebKit, on a phone and a laptop.
export default defineConfig({
  testDir: 'tests/browser',
  fullyParallel: true,
  workers: 6,
  reporter: 'list',
  use: { baseURL: 'http://localhost:4400', reducedMotion: 'reduce' } as never,
  webServer: { command: 'npm start', url: 'http://localhost:4400/en/', reuseExistingServer: true },
  projects: (['chromium', 'webkit'] as const).flatMap((browserName) => [
    { name: `${browserName}-390`, use: { browserName, viewport: { width: 390, height: 844 }, hasTouch: true } },
    { name: `${browserName}-1440`, use: { browserName, viewport: { width: 1440, height: 900 } } },
  ]),
})
