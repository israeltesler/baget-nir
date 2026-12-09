import type { Chain } from '../types'

export const CHAINS: Chain[] = [
  {
    id: 'gefen',
    name: 'שוק הגפן',
    tagline: 'טרי מהשדה אל הסל',
    color: '#0d9488',
    accentGlow: 'rgba(13, 148, 136, 0.45)',
  },
  {
    id: 'kehulim',
    name: 'כחולים מרקט',
    tagline: 'מבצעים שווים כל יום',
    color: '#2563eb',
    accentGlow: 'rgba(37, 99, 235, 0.45)',
  },
  {
    id: 'sel-hazahav',
    name: 'סל הזהב',
    tagline: 'הסופר השכונתי המשפחתי',
    color: '#d97706',
    accentGlow: 'rgba(217, 119, 6, 0.45)',
  },
]

export const CHAIN_PRICE_FACTOR: Record<string, number> = {
  gefen: 1,
  kehulim: 0.92,
  'sel-hazahav': 1.05,
}

export function getChain(id: string): Chain {
  return CHAINS.find((c) => c.id === id) ?? CHAINS[0]
}