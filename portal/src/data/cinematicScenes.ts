import type { DepartmentId } from '../types'

export type CinematicHotspot = {
  productId: string
  /** 0–100 from left of image (LTR coords; flipped visually in RTL layout if needed) */
  x: number
  y: number
}

export type CinematicScene = {
  image: string
  caption?: string
  promo?: { label: string; title: string }
  hotspots: CinematicHotspot[]
}

const base = (import.meta.env.BASE_URL || '/').replace(/\/$/, '')

export const ENTRANCE_IMAGE = `${base}/cinematic/entrance.jpg`
export const MAP_OVERVIEW_IMAGE = `${base}/cinematic/produce.jpg`

export const CINEMATIC_SCENES: Record<DepartmentId, CinematicScene> = {
  produce: {
    image: `${base}/cinematic/produce.jpg`,
    caption: 'מסתובבים בין המחלקות – בדיוק כמו בסופר אמיתי',
    promo: { label: 'מבצע השבוע', title: '1+1 על כל הפירות והירקות' },
    hotspots: [
      { productId: 'p3', x: 58, y: 52 },
      { productId: 'p1', x: 42, y: 48 },
      { productId: 'p2', x: 72, y: 38 },
    ],
  },
  bakery: {
    image: `${base}/cinematic/bakery.jpg`,
    caption: 'מסתובבים בין המחלקות – בדיוק כמו בסופר אמיתי',
    hotspots: [
      { productId: 'p4', x: 50, y: 45 },
      { productId: 'p5', x: 35, y: 50 },
    ],
  },
  dairy: {
    image: `${base}/cinematic/aisle.jpg`,
    caption: 'סל חי שמתעדכן מיד – מוצרים, כמויות ומחירים',
    hotspots: [
      { productId: 'p6', x: 22, y: 42 },
      { productId: 'p8', x: 18, y: 55 },
      { productId: 'p7', x: 26, y: 68 },
    ],
  },
  beverages: {
    image: `${base}/cinematic/aisle.jpg`,
    caption: 'סל חי שמתעדכן מיד – מוצרים, כמויות ומחירים',
    hotspots: [
      { productId: 'p10', x: 78, y: 40 },
      { productId: 'p9', x: 85, y: 52 },
    ],
  },
  snacks: {
    image: `${base}/cinematic/aisle.jpg`,
    caption: 'מסתובבים בין המחלקות – בדיוק כמו בסופר אמיתי',
    hotspots: [
      { productId: 'p11', x: 55, y: 38 },
      { productId: 'p12', x: 48, y: 50 },
    ],
  },
  household: {
    image: `${base}/cinematic/aisle.jpg`,
    caption: 'מסתובבים בין המחלקות – בדיוק כמו בסופר אמיתי',
    hotspots: [
      { productId: 'p13', x: 60, y: 45 },
      { productId: 'p14', x: 52, y: 58 },
    ],
  },
}