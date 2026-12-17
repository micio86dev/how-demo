import { expect, test, type Page } from '@playwright/test'
import { expectPath, open } from './helpers'

async function mockCamera(page: Page, mode: 'ok' | 'NotAllowedError' | 'NotFoundError') {
  await page.addInitScript((mode) => {
    const w = window as unknown as Record<string, unknown>
    w.__calls = 0
    w.__stopped = 0
    w.BarcodeDetector = class {
      static async getSupportedFormats() { return ['qr_code'] }
      async detect() { return [{ rawValue: 'any-vehicle-code' }] }
    }
    const getUserMedia = async () => {
      w.__calls = (w.__calls as number) + 1
      if (mode !== 'ok') throw new DOMException('mock', mode)
      const track = { stop: () => { w.__stopped = (w.__stopped as number) + 1 } }
      return { getTracks: () => [track] }
    }
    Object.defineProperty(navigator, 'mediaDevices', { value: { getUserMedia }, configurable: true })
    Object.defineProperty(HTMLMediaElement.prototype, 'srcObject', { get: () => null, set: () => {}, configurable: true })
    Object.defineProperty(HTMLMediaElement.prototype, 'readyState', { get: () => 4, configurable: true })
    HTMLMediaElement.prototype.play = async () => {}
  }, mode)
}

test('the camera is not requested before an explicit tap', async ({ page }) => {
  await mockCamera(page, 'ok')
  await open(page, '/it/scan')
  await page.waitForTimeout(500)
  expect(await page.evaluate(() => (window as unknown as { __calls: number }).__calls)).toBe(0)
})

test('a detected code opens the demo vehicle and stops the camera', async ({ page }) => {
  await mockCamera(page, 'ok')
  await open(page, '/it/scan')
  await page.getByRole('button', { name: 'Attiva la fotocamera' }).click()
  await expectPath(page, '/it/home')
  expect(await page.evaluate(() => (window as unknown as { __stopped: number }).__stopped)).toBeGreaterThan(0)
})

for (const [error, message] of [
  ['NotAllowedError', 'L’accesso alla fotocamera è stato negato'],
  ['NotFoundError', 'Non è stata trovata nessuna fotocamera'],
] as const) {
  test(`${error} shows a fallback and the demo stays reachable`, async ({ page }) => {
    await mockCamera(page, error)
    await open(page, '/it/scan')
    await page.getByRole('button', { name: 'Attiva la fotocamera' }).click()
    await expect(page.getByRole('status').filter({ hasText: message })).toBeVisible()
    await page.getByRole('link', { name: 'Apri la demo' }).click()
    await expectPath(page, '/it/home')
  })
}

test('an insecure context is explained', async ({ page }) => {
  await page.addInitScript(() => Object.defineProperty(window, 'isSecureContext', { get: () => false }))
  await open(page, '/it/scan')
  await page.getByRole('button', { name: 'Attiva la fotocamera' }).click()
  await expect(page.getByText('connessione sicura (HTTPS)')).toBeVisible()
})

test('a browser without camera APIs is explained', async ({ page }) => {
  await page.addInitScript(() => Object.defineProperty(navigator, 'mediaDevices', { value: undefined, configurable: true }))
  await open(page, '/it/scan')
  await page.getByRole('button', { name: 'Attiva la fotocamera' }).click()
  await expect(page.getByText('non supporta la scansione')).toBeVisible()
})
