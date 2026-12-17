import { expect, type Page } from '@playwright/test'

/** Navigate and wait until Nuxt has hydrated, so clicks reach Vue handlers. */
export async function open(page: Page, path: string) {
  await page.goto(path)
  await hydrated(page)
}

export async function hydrated(page: Page) {
  await page.waitForFunction(() => {
    const app = (document.querySelector('#__nuxt') as (Element & { __vue_app__?: { $nuxt?: { isHydrating?: boolean } } }) | null)?.__vue_app__
    return !!app && app.$nuxt?.isHydrating === false
  })
}

export async function expectPath(page: Page, path: string) {
  await expect.poll(() => new URL(page.url()).pathname.replace(/\/$/, '') || '/').toBe(path)
}
