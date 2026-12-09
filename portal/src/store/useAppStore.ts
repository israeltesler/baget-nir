import { create } from 'zustand'
import type { AppScreen, ChainId, DepartmentId } from '../types'
import { CHAINS } from '../data/chains'

interface AppState {
  screen: AppScreen
  chainId: ChainId
  deliveryAddress: string
  departmentId: DepartmentId | null
  selectedProductId: string | null
  cartOpen: boolean
  panelQty: number
  setChain: (id: ChainId) => void
  setDeliveryAddress: (v: string) => void
  goToMap: () => void
  goToPicker: () => void
  enterDepartment: (id: DepartmentId) => void
  backToMap: () => void
  openShop2D: () => void
  openScanDemo: () => void
  openProduct: (productId: string) => void
  closeProduct: () => void
  setPanelQty: (n: number) => void
  setCartOpen: (open: boolean) => void
  checkoutSuccess: () => void
}

export const useAppStore = create<AppState>((set) => ({
  screen: 'picker',
  chainId: CHAINS[0].id,
  deliveryAddress: '',
  departmentId: null,
  selectedProductId: null,
  cartOpen: false,
  panelQty: 1,
  setChain: (id) => set({ chainId: id }),
  setDeliveryAddress: (v) => set({ deliveryAddress: v }),
  goToMap: () => set({ screen: 'map', departmentId: null, selectedProductId: null }),
  goToPicker: () =>
    set({
      screen: 'picker',
      departmentId: null,
      selectedProductId: null,
    }),
  enterDepartment: (id) =>
    set({ screen: 'department', departmentId: id, selectedProductId: null }),
  backToMap: () =>
    set({ screen: 'map', departmentId: null, selectedProductId: null }),
  openShop2D: () => set({ screen: 'shop2d', selectedProductId: null }),
  openScanDemo: () => set({ screen: 'scanDemo', selectedProductId: null }),
  openProduct: (productId) => set({ selectedProductId: productId, panelQty: 1 }),
  closeProduct: () => set({ selectedProductId: null }),
  setPanelQty: (n) => set({ panelQty: Math.max(1, Math.min(99, n)) }),
  setCartOpen: (open) => set({ cartOpen: open }),
  checkoutSuccess: () => set({ screen: 'success', selectedProductId: null, cartOpen: false }),
}))