import { expect, test } from '@playwright/test'
import { expectPath, hydrated, open } from './helpers'

test.describe('first entry', () => {
  test.describe('supported browser language', () => {
    test.use({ locale: 'de-DE' })
    test('opens the language screen with the detected language selected', async ({ page }) => {
      await page.goto('/')
      await expectPath(page, '/de')
      await expect(page.getByRole('heading', { level: 1 })).toHaveText('Sprache wählen')
      await expect(page.locator('[data-locale=de]')).toHaveAttribute('aria-current', 'true')
      await expect(page.locator('html')).toHaveAttribute('lang', 'de-DE')
    })
  })

  test.describe('unsupported browser language', () => {
    test.use({ locale: 'ja-JP' })
    test('falls back to English', async ({ page }) => {
      await page.goto('/')
      await expectPath(page, '/en')
      await expect(page.getByRole('heading', { level: 1 })).toHaveText('Choose your language')
    })
  })
})

test('a manual language choice persists after refresh and overrides detection', async ({ page }) => {
  await open(page, '/it')
  await page.getByRole('button', { name: 'Français' }).click()
  await expectPath(page, '/fr/welcome')
  await page.reload()
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Avant de commencer')
  await page.goto('/')
  await expectPath(page, '/fr')
})

test('the header menu switches language on the same screen', async ({ page }) => {
  await open(page, '/it/guides/ztl')
  await page.getByRole('button', { name: /Cambia lingua/ }).click()
  await page.getByRole('button', { name: 'Español' }).click()
  await expectPath(page, '/es/guides/ztl')
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Zonas ZTL en Italia')
})

test('the demo works when localStorage is unavailable', async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(window, 'localStorage', { get() { throw new Error('blocked') } })
  })
  await page.goto('/')
  await expectPath(page, '/it')
  await hydrated(page)
  await page.getByRole('button', { name: 'Italiano' }).click()
  await expectPath(page, '/it/welcome')
})

test('disclaimer to homepage', async ({ page }) => {
  await open(page, '/it/welcome')
  await page.getByRole('link', { name: 'Continua' }).click()
  await expectPath(page, '/it/home')
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Come posso aiutarti?')
})

test('homepage to video list to video detail and back', async ({ page }) => {
  await open(page, '/it/home')
  await page.getByRole('link', { name: /Video tutorial/ }).click()
  await expectPath(page, '/it/videos')
  await page.getByRole('link', { name: 'Collegare il telefono' }).click()
  await expectPath(page, '/it/videos/smartphone')
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Connessione smartphone')
  await page.getByRole('button', { name: 'Indietro' }).click()
  await expectPath(page, '/it/videos')
  await page.getByRole('button', { name: 'Indietro' }).click()
  await expectPath(page, '/it/home')
})

test('homepage to sheets list to sheet detail and back, with browser history', async ({ page }) => {
  await open(page, '/it/home')
  await page.getByRole('link', { name: /Schede informative/ }).click()
  await expectPath(page, '/it/guides')
  await page.getByRole('link', { name: 'Parcheggi in Italia' }).click()
  await expectPath(page, '/it/guides/parking')
  await expect(page.getByText('Capire le strisce')).toBeVisible()
  await page.goBack()
  await expectPath(page, '/it/guides')
  await page.goForward()
  await expectPath(page, '/it/guides/parking')
})

test('partner CTA opens the in-app partner page and reset returns to language selection', async ({ page }) => {
  await open(page, '/it/home')
  await page.getByRole('link', { name: 'Vedi' }).click()
  await expectPath(page, '/it/partner')
  await page.getByRole('button', { name: 'Ricomincia la demo' }).click()
  await expectPath(page, '/it')
})

test('the player plays, pauses and seeks', async ({ page }) => {
  await open(page, '/it/videos/navigation')
  const player = page.getByRole('group', { name: 'Video: Navigatore' })
  await expect(player.getByText('Guarda il video solo a veicolo fermo.')).toBeVisible()
  await player.getByRole('button', { name: 'Riproduci' }).last().click()
  await expect(player).toHaveAttribute('data-status', 'playing')
  await player.getByRole('button', { name: 'Pausa' }).click()
  await expect(player).toHaveAttribute('data-status', 'paused')
  await player.getByRole('slider').fill('12')
  await expect(player.getByTestId('player-time')).toContainText(/^00:1[12] \//)
})

test('direct demo QR routes work without camera access', async ({ page }) => {
  await page.goto('/pt/q/demo')
  await expectPath(page, '/pt/home')
  await page.goto('/q/demo')
  await expectPath(page, '/it/home')
})

test('a video opened from the list uses the real media element', async ({ page }) => {
  // Keep the request pending: no decode or network error can trigger the fallback,
  // so this stays valid in browsers without H.264.
  await page.route('**/media/videos/*.mp4', () => {})
  await open(page, '/it/videos')
  await page.getByRole('link', { name: 'Usare il navigatore' }).click()
  await expectPath(page, '/it/videos/navigation')
  const player = page.getByRole('group', { name: 'Video: Navigatore' })
  await expect(player).toBeVisible()
  await page.waitForTimeout(800)
  await expect(player).toHaveAttribute('data-mode', 'media')
  await page.unrouteAll({ behavior: 'ignoreErrors' })
})
