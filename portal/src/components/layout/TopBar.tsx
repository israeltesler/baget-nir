import { getChain } from '../../data/chains'
import { formatILS } from '../../hooks/useProductPrice'
import { useAppStore } from '../../store/useAppStore'
import { useCartStore } from '../../store/useCartStore'

interface TopBarProps {
  showModeToggle?: boolean
}

export function TopBar({ showModeToggle = true }: TopBarProps) {
  const chainId = useAppStore((s) => s.chainId)
  const screen = useAppStore((s) => s.screen)
  const setCartOpen = useAppStore((s) => s.setCartOpen)
  const openShop2D = useAppStore((s) => s.openShop2D)
  const backToMap = useAppStore((s) => s.backToMap)
  const goToPicker = useAppStore((s) => s.goToPicker)

  const subtotal = useCartStore((s) => s.subtotal())
  const itemCount = useCartStore((s) => s.itemCount())
  const chain = getChain(chainId)
  const initial = chain.name.trim().charAt(0)

  return (
    <header className="fixed inset-x-0 top-0 z-40 flex items-center justify-between gap-3 px-4 py-3">
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={screen === 'shop2d' ? backToMap : goToPicker}
          className="glass flex max-w-[52vw] items-center gap-2 rounded-full py-1.5 ps-1.5 pe-3"
        >
          <span
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-sm font-bold text-white"
            style={{ backgroundColor: chain.color }}
          >
            {initial}
          </span>
          <span className="truncate text-sm font-semibold text-white">{chain.name}</span>
        </button>
        {showModeToggle && screen !== 'picker' && screen !== 'success' && (
          <button
            type="button"
            onClick={() => (screen === 'shop2d' ? backToMap() : openShop2D())}
            className="glass hidden rounded-full px-3 py-1.5 text-xs font-medium text-slate-200 sm:block"
          >
            {screen === 'shop2d' ? 'חזרה ל־3D' : 'מצב 2D'}
          </button>
        )}
      </div>

      <button
        type="button"
        onClick={() => setCartOpen(true)}
        className="glass relative flex items-center gap-2 rounded-full px-3 py-2 text-sm font-semibold text-white"
      >
        <span aria-hidden>🛒</span>
        <span>{formatILS(subtotal)}</span>
        {itemCount > 0 && (
          <span
            className="absolute -top-1.5 -start-1.5 flex h-5 min-w-5 items-center justify-center rounded-full px-1 text-[10px] font-bold text-white"
            style={{ backgroundColor: chain.color }}
          >
            {itemCount}
          </span>
        )}
      </button>
    </header>
  )
}