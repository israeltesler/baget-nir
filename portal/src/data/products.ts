import type { DepartmentId, Product } from '../types'

const img = (seed: string) =>
  `https://images.unsplash.com/photo-${seed}?w=400&h=400&fit=crop&q=80`

export const PRODUCTS: Product[] = [
  {
    id: 'p1',
    departmentId: 'produce',
    name: 'עגבניות שרי',
    description: 'ארוז 500 גרם, טרי מהמרכז',
    imageUrl: img('1592840333088-f7e7cc9d99d6'),
    basePrice: 12.9,
    promo: '2 ב־20 ₪',
  },
  {
    id: 'p2',
    departmentId: 'produce',
    name: 'מלפפון',
    description: 'יחידה, ישראלי',
    imageUrl: img('1618379246248-0c03eae0e326'),
    basePrice: 4.5,
  },
  {
    id: 'p3',
    departmentId: 'produce',
    name: 'בננה',
    description: 'קילו',
    imageUrl: img('1571771894821-ce9b6d11d08e'),
    basePrice: 8.9,
  },
  {
    id: 'p4',
    departmentId: 'bakery',
    name: 'חלה טרייה',
    description: 'אפויה היום',
    imageUrl: img('1509440155596-dc9dbba1a1a5'),
    basePrice: 14.0,
  },
  {
    id: 'p5',
    departmentId: 'bakery',
    name: 'קרואסון חמאה',
    description: '6 יחידות',
    imageUrl: img('1555507036-ab1f4038808a'),
    basePrice: 18.5,
  },
  {
    id: 'p6',
    departmentId: 'dairy',
    name: 'חלב 3%',
    description: 'ליטר, תנובה',
    imageUrl: img('1563636619-e9143a79798b'),
    basePrice: 6.9,
  },
  {
    id: 'p7',
    departmentId: 'dairy',
    name: 'גבינה צהובה',
    description: '200 גרם, מגורדת',
    imageUrl: img('1486297948161-e206280ffd7f'),
    basePrice: 22.9,
  },
  {
    id: 'p8',
    departmentId: 'dairy',
    name: 'יוגורט יווני',
    description: '5% שומן, 4 יחידות',
    imageUrl: img('1571212515419-6c0e1b54ac39'),
    basePrice: 19.9,
    promo: 'מבצע השבוע',
  },
  {
    id: 'p9',
    departmentId: 'beverages',
    name: 'מים מינרליים',
    description: '6×1.5 ליטר',
    imageUrl: img('1548839140-f0210016ccda'),
    basePrice: 11.9,
  },
  {
    id: 'p10',
    departmentId: 'beverages',
    name: 'קולה זירו',
    description: '1.5 ליטר',
    imageUrl: img('1554866585-cd948ac00aec'),
    basePrice: 7.5,
  },
  {
    id: 'p11',
    departmentId: 'snacks',
    name: 'תפוצ׳יפס',
    description: '200 גרם',
    imageUrl: img('1566478983879-8dd442f55016'),
    basePrice: 9.9,
  },
  {
    id: 'p12',
    departmentId: 'snacks',
    name: 'שוקולד חלב',
    description: '100 גרם',
    imageUrl: img('1511381939419-b440dcba27a9'),
    basePrice: 6.5,
  },
  {
    id: 'p13',
    departmentId: 'household',
    name: 'נוזל כלים',
    description: '750 מ״ל',
    imageUrl: img('1585421514731-56c8b69ead5c'),
    basePrice: 15.9,
  },
  {
    id: 'p14',
    departmentId: 'household',
    name: 'נייר טואלט',
    description: '24 גלילים',
    imageUrl: img('1584438784890-c99353fa2794'),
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