import { LOCALES, DEFAULT_LOCALE, LOCALE_META } from './app/domain/locale'
import { SHEET_SLUGS, VIDEO_SLUGS } from './app/domain/slugs'

const screens = [
  '', '/welcome', '/home', '/videos', '/guides', '/partner', '/scan', '/q/demo',
  ...VIDEO_SLUGS.map(slug => `/videos/${slug}`),
  ...SHEET_SLUGS.map(slug => `/guides/${slug}`),
]

export default defineNuxtConfig({
  compatibilityDate: '2026-12-01',
  modules: ['@nuxtjs/i18n', '@nuxt/eslint'],
  devtools: { enabled: false },
  telemetry: false,
  css: ['@fontsource-variable/inter/wght.css', '~/assets/css/tokens.css', '~/assets/css/base.css'],
  app: {
    head: {
      viewport: 'width=device-width, initial-scale=1, viewport-fit=cover',
      meta: [
        { name: 'theme-color', content: '#ffffff' },
        { name: 'robots', content: 'noindex, nofollow' },
      ],
      link: [{ rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }],
    },
  },
  i18n: {
    // Locale lives in the `[locale]` route segment (see app/middleware/locale.global.ts).
    strategy: 'no_prefix',
    defaultLocale: DEFAULT_LOCALE,
    detectBrowserLanguage: false,
    locales: LOCALES.map(code => ({
      code,
      language: LOCALE_META[code].language,
      name: LOCALE_META[code].name,
      file: `${code}.json`,
    })),
  },
  nitro: {
    prerender: {
      crawlLinks: true,
      failOnError: true,
      routes: ['/', '/q/demo', ...LOCALES.flatMap(code => screens.map(path => `/${code}${path}`))],
    },
  },
})
