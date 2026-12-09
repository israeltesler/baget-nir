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

  return (
    <header className="glass-strong fixed inset-x-0 top-0 z-40 flex items-center gap-3 px-4 py-3 safe-top">
      <button
        type="button"
        onClick={screen === 'shop2d' ? backToMap : goToPicker}
        className="shrink-0 rounded-xl px-2 py-1 text-sm text-slate-400 transition hover:text-white"
        aria-label="חזרה"
      >
        ←
      </button>
      <div className="min-w-0 flex-1">
        <p className="truncate text-xs text-slate-400">פורטל · PORTAL</p>
        <p className="truncate text-sm font-semibold" style={{ color: chain.color }}>
          {chain.name}
        </p>
      </div>
      {showModeToggle && screen !== 'picker' && screen !== 'success' && (
        <button
          type="button"
          onClick={() => (screen === 'shop2d' ? backToMap() : openShop2D())}
          className="hidden rounded-full border border-white/10 px-3 py-1.5 text-xs font-medium text-slate-200 sm:block"
        >
          {screen === 'shop2d' ? 'חזרה ל־3D' : 'מצב 2D'}
        </button>
      )}
      <button
        type="button"
        onClick={() => setCartOpen(true)}
        className="relative flex items-center gap-2 rounded-2xl px-3 py-2 text-sm font-semibold text-white transition"
        style={{
          background: `linear-gradient(135deg, ${chain.color}dd, ${chain.color}99)`,
          boxShadow: `0 0 24px ${chain.accentGlow}`,
        }}
      >
        <span aria-hidden>🛒</span>
        <span>{formatILS(subtotal)}</span>
        {itemCount > 0 && (
          <span className="absolute -top-1 -start-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-white px-1 text-[10px] font-bold text-slate-900">
            {itemCount}
          </span>
        )}
      </button>
    </header>
  )
}