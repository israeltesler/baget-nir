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
  const openScanDemo = useAppStore((s) => s.openScanDemo)
  const backToMap = useAppStore((s) => s.backToMap)

  const subtotal = useCartStore((s) => s.subtotal())
  const itemCount = useCartStore((s) => s.itemCount())
  const chain = getChain(chainId)
  const initial = chain.name.trim().charAt(0)
  const in3D = screen === 'map' || screen === 'department'

  return (
    <header className="fixed inset-x-0 top-0 z-40 flex items-center justify-between gap-2 px-3 py-2.5 sm:px-4">
      <button
        type="button"
        onClick={() => setCartOpen(true)}
        className="topbar-pill relative flex items-center gap-2 rounded-full px-3 py-2 text-sm font-semibold text-white shadow-lg"
      >
        <span aria-hidden className="text-base">
          🛒
        </span>
        <span>{formatILS(subtotal)}</span>
        {itemCount > 0 && (
          <span
            className="absolute -top-1.5 flex h-5 min-w-5 items-center justify-center rounded-full px-1 text-[10px] font-bold text-white"
            style={{
              insetInlineStart: '-0.25rem',
              backgroundColor: chain.color,
            }}
          >
            {itemCount}
          </span>
        )}
      </button>

      <div className="flex flex-1 items-center justify-center gap-2 px-1">
        {showModeToggle && screen !== 'picker' && screen !== 'success' && (
          <nav
            className="mode-toggle flex max-w-[min(100%,20rem)] overflow-x-auto rounded-full p-1 [-ms-overflow-style:none] [scrollbar-width:none] sm:max-w-none [&::-webkit-scrollbar]:hidden"
            aria-label="מצב קנייה"
          >
            <button
              type="button"
              onClick={() => {
                if (screen !== 'shop2d') openShop2D()
              }}
              className={`shrink-0 rounded-full px-2.5 py-1.5 text-[11px] font-semibold transition sm:px-3 sm:text-xs ${
                screen === 'shop2d' ? 'bg-white text-slate-900 shadow' : 'text-slate-300 hover:text-white'
              }`}
            >
              רשימת מוצרים
            </button>
            <button
              type="button"
              onClick={() => {
                if (!in3D) backToMap()
              }}
              className={`shrink-0 rounded-full px-2.5 py-1.5 text-[11px] font-semibold transition sm:px-3 sm:text-xs ${
                in3D ? 'bg-white text-slate-900 shadow' : 'text-slate-300 hover:text-white'
              }`}
            >
              סופר תלת־ממדי
            </button>
            <button
              type="button"
              onClick={() => {
                if (screen !== 'scanDemo') openScanDemo()
              }}
              className={`shrink-0 rounded-full px-2.5 py-1.5 text-[11px] font-semibold transition sm:px-3 sm:text-xs ${
                screen === 'scanDemo'
                  ? 'bg-white text-slate-900 shadow'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              דוגמת סריקה
            </button>
          </nav>
        )}
      </div>

      <button
        type="button"
        onClick={screen === 'shop2d' || screen === 'scanDemo' ? backToMap : undefined}
        className="topbar-pill flex max-w-[42vw] items-center gap-2 rounded-full py-1.5 ps-1.5 pe-3 sm:max-w-none"
      >
        <span
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-sm font-bold text-white"
          style={{ backgroundColor: chain.color }}
        >
          {initial}
        </span>
        <span className="truncate text-sm font-semibold text-white">{chain.name}</span>
      </button>
    </header>
  )
}