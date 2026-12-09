import type { DepartmentId, Product } from '../types'

/** Stable CDN images (previous Unsplash photo IDs were 404 and blocked 3D load). */
const img = (id: string) =>
  `https://picsum.photos/seed/portal-${id}/400/400`

export const PRODUCTS: Product[] = [
  {
    id: 'p1',
    departmentId: 'produce',
    name: 'עגבניות',
    description: 'ארוז 500 גרם, טרי מהמרכז',
    imageUrl: img('p1'),
    basePrice: 12.9,
    promo: '2 ב־20 ₪',
  },
  {
    id: 'p2',
    departmentId: 'produce',
    name: 'מלפפון',
    description: 'יחידה, ישראלי',
    imageUrl: img('p2'),
    basePrice: 4.5,
  },
  {
    id: 'p3',
    departmentId: 'produce',
    name: 'תפוזים - 1 ק"ג',
    description: 'מתוקים ועסיסיים',
    imageUrl: img('p3'),
    basePrice: 7.9,
  },
  {
    id: 'p4',
    departmentId: 'bakery',
    name: 'באגט צרפתי',
    description: 'אפייה טרייה מהטאבון',
    imageUrl: img('p4'),
    basePrice: 12.9,
  },
  {
    id: 'p5',
    departmentId: 'bakery',
    name: 'קרואסון חמאה',
    description: '6 יחידות',
    imageUrl: img('p5'),
    basePrice: 18.5,
  },
  {
    id: 'p6',
    departmentId: 'dairy',
    name: 'חלב טרי 3%',
    description: 'ליטר, תנובה',
    imageUrl: img('p6'),
    basePrice: 6.9,
  },
  {
    id: 'p7',
    departmentId: 'dairy',
    name: 'גבינה צהובה',
    description: '200 גרם, מגורדת',
    imageUrl: img('p7'),
    basePrice: 22.9,
  },
  {
    id: 'p8',
    departmentId: 'dairy',
    name: 'יוגורט יווני',
    description: '5% שומן, 4 יחידות',
    imageUrl: img('p8'),
    basePrice: 19.9,
    promo: 'מבצע השבוע',
  },
  {
    id: 'p9',
    departmentId: 'beverages',
    name: 'מים מינרליים',
    description: '6×1.5 ליטר',
    imageUrl: img('p9'),
    basePrice: 11.9,
  },
  {
    id: 'p10',
    departmentId: 'beverages',
    name: 'קולה זירו',
    description: '1.5 ליטר',
    imageUrl: img('p10'),
    basePrice: 7.5,
  },
  {
    id: 'p11',
    departmentId: 'snacks',
    name: 'תפוצ׳יפס',
    description: '200 גרם',
    imageUrl: img('p11'),
    basePrice: 9.9,
  },
  {
    id: 'p12',
    departmentId: 'snacks',
    name: 'שוקולד חלב',
    description: '100 גרם',
    imageUrl: img('p12'),
    basePrice: 6.5,
  },
  {
    id: 'p13',
    departmentId: 'household',
    name: 'נוזל כלים',
    description: '750 מ״ל',
    imageUrl: img('p13'),
    basePrice: 15.9,
  },
  {
    id: 'p14',
    departmentId: 'household',
    name: 'נייר טואלט',
    description: '24 גלילים',
    imageUrl: img('p14'),
    basePrice: 39.9,
    promo: 'משלוח חינם מעל 150 ₪',
  },
]

export function productsByDepartment(departmentId: DepartmentId): Product[] {
  return PRODUCTS.filter((p) => p.departmentId === departmentId)
}

export function getProduct(id: string): Product | undefined {
  return PRODUCTS.find((p) => p.id === id)
}