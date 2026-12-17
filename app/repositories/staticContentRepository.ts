import { editorial as bundled, type Editorial } from '~/data/demo/editorial'
import { sheetMedia, vehicle, videoDurations } from '~/data/demo/fixtures'
import type { ContentRepository, InfoSheet, VideoItem } from '~/domain/content'
import { DEFAULT_LOCALE, type Locale } from '~/domain/locale'
import { SHEET_SLUGS, VIDEO_SLUGS, type SheetSlug, type VideoSlug } from '~/domain/slugs'

export function createStaticContentRepository(
  source: Partial<Record<Locale, Editorial>> = bundled,
): ContentRepository {
  function textFor(locale: Locale): Editorial {
    const text = source[locale] ?? source[DEFAULT_LOCALE]
    if (!text) throw new Error(`Missing editorial content for "${locale}" and the default locale`)
    return text
  }

  function video(slug: VideoSlug, locale: Locale): VideoItem {
    const text = textFor(locale)
    return {
      slug,
      order: VIDEO_SLUGS.indexOf(slug) + 1,
      ...text.videos[slug],
      safetyWarning: text.safetyWarning,
      durationSeconds: videoDurations[slug],
      icon: `/icons/icon-video-${slug}.svg`,
      poster: `/media/posters/${slug}.jpg`,
      src: `/media/videos/${slug}.mp4`,
      captions: [],
    }
  }

  function sheet(slug: SheetSlug, locale: Locale): InfoSheet {
    const text = textFor(locale).sheets[slug]
    const media = sheetMedia[slug]
    return {
      slug,
      order: SHEET_SLUGS.indexOf(slug) + 1,
      country: 'IT',
      icon: `/icons/icon-guide-${slug}.svg`,
      listTitle: text.listTitle,
      title: text.title,
      summary: text.summary,
      hero: media.hero,
      blocks: text.blocks.map((block, i) => ({ ...block, image: media.blocks[i] ?? null })),
      note: text.note,
    }
  }

  return {
    getVehicle: async () => vehicle,
    listVideos: async locale => VIDEO_SLUGS.map(slug => video(slug, locale)),
    getVideo: async (slug, locale) =>
      (VIDEO_SLUGS as readonly string[]).includes(slug) ? video(slug as VideoSlug, locale) : null,
    listSheets: async locale => SHEET_SLUGS.map(slug => sheet(slug, locale)),
    getSheet: async (slug, locale) =>
      (SHEET_SLUGS as readonly string[]).includes(slug) ? sheet(slug as SheetSlug, locale) : null,
    getPartner: async locale => ({ ...textFor(locale).partner, destination: '/partner' }),
  }
}
