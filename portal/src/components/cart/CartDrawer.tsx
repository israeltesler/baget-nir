import { getChain } from '../../data/chains'
import { formatILS } from '../../hooks/useProductPrice'
import { useAppStore } from '../../store/useAppStore'
import { useCartStore } from '../../store/useCartStore'

export function CartDrawer() {
  const cartOpen = useAppStore((s) => s.cartOpen)
  const setCartOpen = useAppStore((s) => s.setCartOpen)
  const checkoutSuccess = useAppStore((s) => s.checkoutSuccess)
  const chainId = useAppStore((s) => s.chainId)
  const chain = getChain(chainId)

  const lines = useCartStore((s) => s.lines)
  const setQty = useCartStore((s) => s.setQty)
  const removeLine = useCartStore((s) => s.removeLine)
  const subtotal = useCartStore((s) => s.subtotal())
  const clear = useCartStore((s) => s.clear)

  if (!cartOpen) return null

  const handleCheckout = () => {
    clear()
    checkoutSuccess()
  }

  return (
    <div className="fixed inset-0 z-50 flex justify-start">
      <button
        type="button"
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        aria-label="סגירה"
        onClick={() => setCartOpen(false)}
      />
      <aside className="glass-strong relative ms-auto flex h-full w-full max-w-md flex-col shadow-2xl sm:max-w-sm">
        <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
          <div>
            <h2 className="text-lg font-bold">הסל שלי</h2>
            <p className="text-xs text-teal-400/90">מתעדכן בזמן אמת · 3D ו־2D</p>
          </div>
          <button
            type="button"
            onClick={() => setCartOpen(false)}
            className="rounded-lg px-3 py-1 text-slate-400 hover:text-white"
          >
            סגור
          </button>
        </div>

        <ul className="flex-1 overflow-y-auto px-4 py-3">
          {lines.length === 0 ? (
            <li className="py-12 text-center text-slate-500">הסל ריק — הוסיפו מוצרים מהחנות</li>
          ) : (
            lines.map((line) => (
              <li
                key={line.productId}
                className="mb-3 flex gap-3 rounded-xl border border-white/5 bg-white/5 p-3"
              >
                <img
                  src={line.imageUrl}
                  alt=""
                  className="h-16 w-16 shrink-0 rounded-lg object-cover"
                />
                <div className="min-w-0 flex-1">
                  <p className="truncate font-medium">{line.name}</p>
                  <p className="text-sm text-slate-400">{formatILS(line.price)}</p>
                  <div className="mt-2 flex items-center gap-2">
                    <button
                      type="button"
                      className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/10"
                      onClick={() => setQty(line.productId, line.qty - 1)}
                    >
                      −
                    </button>
                    <span className="min-w-6 text-center text-sm">{line.qty}</span>
                    <button
                      type="button"
                      className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/10"
                      onClick={() => setQty(line.productId, line.qty + 1)}
                    >
                      +
                    </button>
                    <button
                      type="button"
                      className="ms-auto text-xs text-red-400"
                      onClick={() => removeLine(line.productId)}
                    >
                      הסר
                    </button>
                  </div>
                </div>
              </li>
            ))
          )}
        </ul>

        <div className="border-t border-white/10 p-5">
          <div className="mb-4 flex justify-between text-lg font-semibold">
            <span>סה״כ</span>
            <span>{formatILS(subtotal)}</span>
          </div>
          <button
            type="button"
            disabled={lines.length === 0}
            onClick={handleCheckout}
            className="w-full rounded-2xl py-3.5 font-bold text-white disabled:opacity-40"
            style={{ backgroundColor: chain.color }}
          >
            לתשלום (דמו)
          </button>
        </div>
      </aside>
    </div>
  )
}