import { describe, expect, it } from 'vitest'
import { detectLocale, isLocale } from '~/domain/locale'
import { readStoredLocale, writeStoredLocale } from '~/domain/localePreference'

describe('detectLocale', () => {
  it.each([
    [['it-IT'], 'it'], [['es-AR', 'en'], 'es'], [['fr-CA'], 'fr'],
    [['de'], 'de'], [['pt-BR'], 'pt'], [['EN_us'], 'en'],
    [['ja-JP', 'de-AT'], 'de'],
  ])('%j -> %s', (languages, expected) => {
    expect(detectLocale(languages)).toBe(expected)
  })

  it.each([[[]], [['ja-JP']], [['', 'zh']]])('falls back to English for %j', (languages) => {
    expect(detectLocale(languages)).toBe('en')
  })

  it('recognises only supported locales', () => {
    expect(isLocale('pt')).toBe(true)
    expect(isLocale('ja')).toBe(false)
    expect(isLocale(null)).toBe(false)
  })
})

describe('locale preference', () => {
  const broken = () => {
    throw new Error('storage disabled')
  }

  it('returns a stored supported locale', () => {
    expect(readStoredLocale(() => ({ getItem: () => 'fr' }))).toBe('fr')
  })

  it('ignores unsupported stored values', () => {
    expect(readStoredLocale(() => ({ getItem: () => 'xx' }))).toBeNull()
  })

  it('survives unavailable storage', () => {
    expect(readStoredLocale(broken)).toBeNull()
    expect(() => writeStoredLocale('de', broken)).not.toThrow()
  })
})
