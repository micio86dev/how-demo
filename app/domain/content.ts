import type { Locale } from './locale'
import type { SheetSlug, VideoSlug } from './slugs'

export interface Vehicle {
  id: string
  make: string
  model: string
  displayName: string
}

export interface CaptionTrack {
  locale: Locale
  src: string
}

export interface VideoItem {
  slug: VideoSlug
  order: number
  listTitle: string
  title: string
  safetyWarning: string
  durationSeconds: number
  icon: string
  poster: string
  /** Absent when no real media exists: the player falls back to a simulated timeline. */
  src: string | null
  captions: CaptionTrack[]
}

export interface SheetImage {
  src: string
  /** CSS object-position reproducing the crop chosen in the design. */
  position: string
}

export interface SheetBlock {
  title: string
  /** Lightweight markup: newline = line, "- " = list item, **text** = emphasis. */
  body: string
  image: SheetImage | null
}

export interface InfoSheet {
  slug: SheetSlug
  order: number
  country: string
  icon: string
  listTitle: string
  title: string
  summary: string
  hero: SheetImage
  blocks: SheetBlock[]
  note: { label: string, strong: string, text: string }
}

export interface Partner {
  label: string
  name: string
  info: string
  cta: string
  destination: string
  pageBody: string
}

/** Data-access boundary. The future API adapter implements this same interface. */
export interface ContentRepository {
  getVehicle: () => Promise<Vehicle>
  listVideos: (locale: Locale) => Promise<VideoItem[]>
  getVideo: (slug: string, locale: Locale) => Promise<VideoItem | null>
  listSheets: (locale: Locale) => Promise<InfoSheet[]>
  getSheet: (slug: string, locale: Locale) => Promise<InfoSheet | null>
  getPartner: (locale: Locale) => Promise<Partner>
}
