import { expect, test } from '@playwright/test'
import { expectPath, open } from './helpers'
import { LOCALES } from '../../app/domain/locale'
import { SHEET_SLUGS, VIDEO_SLUGS } from '../../app/domain/slugs'

const screens = [
  '', '/welcome', '/home', '/videos', '/guides', '/partner', '/scan',
  ...VIDEO_SLUGS.map(slug => `/videos/${slug}`),
  ...SHEET_SLUGS.map(slug => `/guides/${slug}`),
]

test('deep links survive a refresh', async ({ page }) => {
  for (const path of ['/it/home', '/en/videos/climate', '/de/guides/tolls', '/fr/scan']) {
    await open(page, path)
    const response = await page.reload()
    expect([200, 304]).toContain(response?.status())
    await expectPath(page, path)
  }
})

for (const locale of LOCALES) {
  test(`[${locale}] every screen renders without console errors, broken images or third-party requests`, async ({ page, baseURL, browserName }) => {
    test.skip(browserName !== 'chromium', 'full crawl runs once per Chromium profile')
    test.setTimeout(180_000)
    const problems: string[] = []
    page.on('console', (message) => {
      if (message.type() === 'error') problems.push(`console: ${message.text()} @ ${message.location().url}`)
    })
    page.on('pageerror', error => problems.push(`pageerror: ${error.message}`))
    page.on('request', (request) => {
      const url = new URL(request.url())
      if (url.protocol.startsWith('http') && url.origin !== new URL(baseURL!).origin) problems.push(`third party: ${url.origin}`)
    })
    for (const screen of screens) {
      await open(page, `/${locale}${screen}`)
      await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
      const broken = await page.evaluate(async () => {
        const images = [...document.images]
        images.forEach(image => (image.loading = 'eager'))
        await Promise.all(images.map(image => image.decode().catch(() => {})))
        return images.filter(image => !image.naturalWidth).map(image => image.src)
      })
      expect(broken, screen).toEqual([])
    }
    expect(problems).toEqual([])
  })
}

for (const width of [320, 360, 390, 430, 768, 1440]) {
  for (const locale of ['de', 'fr', 'es', 'pt'] as const) {
    test(`[${locale}] no horizontal overflow at ${width}px`, async ({ page }, info) => {
      test.skip(info.project.name !== 'chromium', 'viewport sweep runs once')
      test.setTimeout(120_000)
      await page.setViewportSize({ width, height: 900 })
      for (const screen of screens) {
        await open(page, `/${locale}${screen}`)
        const overflowing = await page.evaluate(() => {
          const shell = document.querySelector('.app-shell')!
          const limit = shell.getBoundingClientRect()
          return [...shell.querySelectorAll('h1, h2, p, a, button, li, span')]
            .filter((el) => {
              if (!(el as HTMLElement).offsetParent || el.closest('.visually-hidden')) return false
              const box = el.getBoundingClientRect()
              return box.width > 0 && (box.left < limit.left - 1 || box.right > limit.right + 1)
            })
            .map(el => `${el.tagName}: ${el.textContent?.trim().slice(0, 60)}`)
        })
        expect(overflowing, `${locale}${screen}`).toEqual([])
      }
    })
  }
}
