import { describe, expect, it } from 'vitest'
import { LOCALES, type Locale } from '~/domain/locale'
import { SHEET_SLUGS, VIDEO_SLUGS } from '~/domain/slugs'
import { createStaticContentRepository } from '~/repositories/staticContentRepository'
import { editorial } from '~/data/demo/editorial'

const repo = createStaticContentRepository()

describe.each(LOCALES)('static content repository [%s]', (locale) => {
  it('returns the eight videos in Figma order with media and posters', async () => {
    const videos = await repo.listVideos(locale)
    expect(videos.map(v => v.slug)).toEqual([...VIDEO_SLUGS])
    for (const v of videos) {
      expect(v.title && v.listTitle && v.poster && v.safetyWarning).toBeTruthy()
      expect(v.durationSeconds).toBeGreaterThan(0)
    }
  })

  it('returns the four sheets with body blocks', async () => {
    const sheets = await repo.listSheets(locale)
    expect(sheets.map(s => s.slug)).toEqual([...SHEET_SLUGS])
    for (const s of sheets) {
      expect(s.blocks.length).toBeGreaterThanOrEqual(4)
      expect(s.note.strong.length).toBeGreaterThan(0)
    }
  })

  it('returns the partner placeholder', async () => {
    expect((await repo.getPartner(locale)).name.length).toBeGreaterThan(0)
  })
})

describe('lookups and fallback', () => {
  it('returns null for unknown slugs', async () => {
    expect(await repo.getVideo('nope', 'it')).toBeNull()
    expect(await repo.getSheet('nope', 'it')).toBeNull()
  })

  it('falls back to English when a locale has no editorial content', async () => {
    const partial = createStaticContentRepository({ en: editorial.en })
    expect((await partial.getVideo('climate', 'de' as Locale))?.title).toBe(editorial.en!.videos.climate.title)
  })

  it('keeps the approved Italian copy', async () => {
    expect((await repo.getVideo('smartphone', 'it'))).toMatchObject({ listTitle: 'Collegare il telefono', title: 'Connessione smartphone' })
  })
})
