import type { Department } from '../types'

export const DEPARTMENTS: Department[] = [
  { id: 'produce', name: 'פירות וירקות', mapCol: 0, mapRow: 0, icon: '🥬' },
  { id: 'bakery', name: 'מאפייה', mapCol: 1, mapRow: 0, icon: '🥖' },
  { id: 'dairy', name: 'מוצרי חלב', mapCol: 2, mapRow: 0, icon: '🥛' },
  { id: 'beverages', name: 'משקאות', mapCol: 0, mapRow: 1, icon: '🥤' },
  { id: 'snacks', name: 'חטיפים', mapCol: 1, mapRow: 1, icon: '🍿' },
  { id: 'household', name: 'ניקיון ובית', mapCol: 2, mapRow: 1, icon: '🧴' },
]

export function getDepartment(id: string): Department | undefined {
  return DEPARTMENTS.find((d) => d.id === id)
}