export type ChainId = 'gefen' | 'kehulim' | 'sel-hazahav'

export interface Chain {
  id: ChainId
  name: string
  tagline: string
  color: string
  accentGlow: string
}

export type DepartmentId =
  | 'produce'
  | 'bakery'
  | 'dairy'
  | 'beverages'
  | 'snacks'
  | 'household'

export interface Department {
  id: DepartmentId
  name: string
  /** Bird's-eye map position (normalized grid) */
  mapCol: number
  mapRow: number
  icon: string
}

export interface Product {
  id: string
  departmentId: DepartmentId
  name: string
  description: string
  imageUrl: string
  /** Base price; chain multiplier applied at display */
  basePrice: number
  promo?: string
}

export interface CartLine {
  productId: string
  name: string
  price: number
  qty: number
  imageUrl: string
}

export type AppScreen =
  | 'picker'
  | 'map'
  | 'department'
  | 'shop2d'
  | 'scanDemo'
  | 'success'