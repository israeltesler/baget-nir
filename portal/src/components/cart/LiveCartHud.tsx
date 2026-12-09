import { getChain } from '../../data/chains'
import { formatILS } from '../../hooks/useProductPrice'
import { useAppStore } from '../../store/useAppStore'
import { useCartStore } from '../../store/useCartStore'

export function LiveCartHud() {
  const screen = useAppStore((s) => s.screen)
  const chainId = useAppStore((s) => s.chainId)
  const setCartOpen = useAppStore((s) => s.setCartOpen)
  const lines = useCartStore((s) => s.lines)
  const subtotal = useCartStore((s) => s.subtotal())
  const chain = getChain(chainId)

  const show = (screen === 'department' || screen === 'map') && lines.length > 0
  if (!show) return null

  return (
    <aside
      className="live-cart-hud fixed z-30 hidden max-h-[min(52vh,22rem)] w-[min(17rem,42vw)] flex-col overflow-hidden rounded-2xl shadow-2xl sm:flex"
      style={{ insetInlineStart: '1rem', top: '5.25rem' }}
      aria-label="הסל שלי"
    >
      <header className="flex items-start justify-between gap-2 border-b border-white/10 px-4 py-3">
        <div>
          <h2 className="text-sm font-bold text-white">הסל שלי</h2>
          <p className="text-[11px] text-slate-400">מתעדכן בזמן אמת</p>
        </div>
        <span className="live-dot flex items-center gap-1 rounded-full bg-white/10 px-2 py-0.5 text-[10px] font-semibold text-emerald-400">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden />
          LIVE
        </span>
      </header>
      <ul className="flex-1 space-y-2 overflow-y-auto px-3 py-2">
        {lines.map((line) => (
          <li key={line.productId} className="flex items-center gap-2 text-xs">
            <img src={line.imageUrl} alt="" className="h-9 w-9 shrink-0 rounded-lg object-cover" />
            <div className="min-w-0 flex-1">
              <p className="truncate font-medium text-slate-100">{line.name}</p>
              <p className="text-[10px] text-slate-500">כמות: {line.qty}</p>
            </div>
            <span className="shrink-0 font-semibold text-slate-200">
              {formatILS(line.price * line.qty)}
            </span>
          </li>
        ))}
      </ul>
      <footer className="border-t border-white/10 px-4 py-3">
        <TotalRow label="סה״כ" value={formatILS(subtotal)} accent={chain.color} />
        <button
          type="button"
          onClick={() => setCartOpen(true)}
          className="mt-2 w-full rounded-xl py-2 text-xs font-bold text-white transition hover:brightness-110"
          style={{ backgroundColor: chain.color }}
        >
          לתשלום
        </button>
      </footer>
    </aside>
  )
}

function TotalRow({
  label,
  value,
  accent,
}: {
  label: string
  value: string
  accent: string
}) {
  return (
    <div className="flex items-center justify-between text-sm font-bold text-white">
      <span>{label}</span>
      <span style={{ color: accent }}>{value}</span>
    </div>
  )
}