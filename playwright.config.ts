import { existsSync } from 'node:fs'
import { defineConfig, devices } from '@playwright/test'

// Point BASE_URL at Docker or at the future API-backed app to reuse the same journeys.
const external = process.env.BASE_URL
const hasEdge = existsSync('/Applications/Microsoft Edge.app')

export default defineConfig({
  testDir: 'tests/e2e',
  fullyParallel: true,
  workers: 4,
  reporter: [['list']],
  use: { baseURL: external ?? 'http://localhost:47817', locale: 'it-IT' },
  webServer: external
    ? undefined
    : { command: 'node scripts/serve-static.mjs', url: 'http://localhost:47817', reuseExistingServer: true },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    ...(hasEdge ? [{ name: 'edge', use: { ...devices['Desktop Edge'], channel: 'msedge' } }] : []),
    { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
    { name: 'webkit', use: { ...devices['Desktop Safari'] } },
    { name: 'mobile-chrome', use: { ...devices['Pixel 7'] } },
    { name: 'mobile-safari', use: { ...devices['iPhone 14'] } },
  ],
})
