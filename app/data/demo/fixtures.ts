import type { SheetImage, Vehicle } from '~/domain/content'
import type { SheetSlug, VideoSlug } from '~/domain/slugs'

export const vehicle: Vehicle = { id: 'byd-atto-2', make: 'BYD', model: 'ATTO 2', displayName: 'BYD ATTO 2' }

export const videoDurations: Record<VideoSlug, number> = {
  'doors-and-trunk': 30,
  'seat-mirrors-steering': 38,
  'system-language': 33,
  'smartphone': 66,
  'navigation': 25,
  'driver-assistance': 68,
  'climate': 65,
  'fuel-door': 30,
}

const img = (name: string, position = '50% 50%'): SheetImage => ({ src: `/media/guides/${name}.jpg`, position })

export const sheetMedia: Record<SheetSlug, { hero: SheetImage, blocks: (SheetImage | null)[] }> = {
  tolls: { hero: img('tolls-0', '50% 53%'), blocks: [null, null, img('tolls-2'), img('tolls-3')] },
  parking: { hero: img('parking-0', '50% 21%'), blocks: [null, img('parking-1'), img('parking-2', '0% 33%'), img('parking-3')] },
  refuelling: { hero: img('refuelling-0', '50% 55%'), blocks: [img('refuelling-1'), img('refuelling-2'), img('refuelling-3', '50% 57%'), img('refuelling-4', '50% 63%')] },
  ztl: { hero: img('ztl-0', '50% 22%'), blocks: [null, img('ztl-1'), img('ztl-2', '50% 4%'), img('ztl-3', '50% 30%')] },
}
