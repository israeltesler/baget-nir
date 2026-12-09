import { create } from 'zustand'
import type { CartLine } from '../types'

interface CartState {
  lines: CartLine[]
  addLine: (line: Omit<CartLine, 'qty'> & { qty?: number }) => void
  setQty: (productId: string, qty: number) => void
  removeLine: (productId: string) => void
  clear: () => void
  itemCount: () => number
  subtotal: () => number
}

export const useCartStore = create<CartState>((set, get) => ({
  lines: [],
  addLine: ({ productId, name, price, imageUrl, qty = 1 }) => {
    set((state) => {
      const existing = state.lines.find((l) => l.productId === productId)
      if (existing) {
        return {
          lines: state.lines.map((l) =>
            l.productId === productId ? { ...l, qty: l.qty + qty } : l,
          ),
        }
      }
      return {
        lines: [...state.lines, { productId, name, price, imageUrl, qty }],
      }
    })
  },
  setQty: (productId, qty) => {
    if (qty < 1) {
      get().removeLine(productId)
      return
    }
    set((state) => ({
      lines: state.lines.map((l) => (l.productId === productId ? { ...l, qty } : l)),
    }))
  },
  removeLine: (productId) =>
    set((state) => ({
      lines: state.lines.filter((l) => l.productId !== productId),
    })),
  clear: () => set({ lines: [] }),
  itemCount: () => get().lines.reduce((n, l) => n + l.qty, 0),
  subtotal: () =>
    get().lines.reduce((sum, l) => sum + l.price * l.qty, 0),
}))