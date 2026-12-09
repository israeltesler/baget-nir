import { CHAIN_PRICE_FACTOR } from '../data/chains'
import { useAppStore } from '../store/useAppStore'

export function useProductPrice(basePrice: number): number {
  const chainId = useAppStore((s) => s.chainId)
  const factor = CHAIN_PRICE_FACTOR[chainId] ?? 1
  return Math.round(basePrice * factor * 100) / 100
}

export function formatILS(amount: number): string {
  return `₪${amount.toFixed(2)}`
}