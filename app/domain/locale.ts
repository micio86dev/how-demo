export const LOCALES = ['it', 'en', 'es', 'fr', 'de', 'pt'] as const

export type Locale = (typeof LOCALES)[number]

export const DEFAULT_LOCALE: Locale = 'en'

export const LOCALE_META: Record<Locale, { name: string, language: string }> = {
  it: { name: 'Italiano', language: 'it-IT' },
  en: { name: 'English', language: 'en-GB' },
  es: { name: 'Español', language: 'es-ES' },
  fr: { name: 'Français', language: 'fr-FR' },
  de: { name: 'Deutsch', language: 'de-DE' },
  pt: { name: 'Português', language: 'pt-PT' },
}

export function isLocale(value: unknown): value is Locale {
  return typeof value === 'string' && (LOCALES as readonly string[]).includes(value)
}

/** First supported locale among the browser's preferred languages, else English. */
export function detectLocale(languages: readonly string[]): Locale {
  for (const tag of languages) {
    const primary = tag.toLowerCase().split(/[-_]/)[0]
    if (isLocale(primary)) return primary
  }
  return DEFAULT_LOCALE
}
