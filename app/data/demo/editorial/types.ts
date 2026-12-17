import type { SheetSlug, VideoSlug } from '~/domain/slugs'

export interface SheetText {
  listTitle: string
  title: string
  summary: string
  blocks: { title: string, body: string }[]
  note: { label: string, strong: string, text: string }
}

export interface Editorial {
  safetyWarning: string
  partner: { label: string, name: string, info: string, cta: string, pageBody: string }
  videos: Record<VideoSlug, { listTitle: string, title: string }>
  sheets: Record<SheetSlug, SheetText>
}
