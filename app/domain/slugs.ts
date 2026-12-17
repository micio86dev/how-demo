export const VIDEO_SLUGS = [
  'doors-and-trunk',
  'seat-mirrors-steering',
  'system-language',
  'smartphone',
  'navigation',
  'driver-assistance',
  'climate',
  'fuel-door',
] as const

export const SHEET_SLUGS = ['tolls', 'parking', 'refuelling', 'ztl'] as const

export type VideoSlug = (typeof VIDEO_SLUGS)[number]
export type SheetSlug = (typeof SHEET_SLUGS)[number]
