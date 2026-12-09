import { getProduct } from '../../data/products'
import { getDepartment } from '../../data/departments'
import { formatILS, useProductPrice } from '../../hooks/useProductPrice'
import { getChain } from '../../data/chains'
import { useAppStore } from '../../store/useAppStore'
import { useCartStore } from '../../store/useCartStore'

export function ProductPanel({ variant = 'default' }: { variant?: 'default' | 'cinematic' }) {
  const selectedProductId = useAppStore((s) => s.selectedProductId)
  const panelQty = useAppStore((s) => s.panelQty)
  const setPanelQty = useAppStore((s) => s.setPanelQty)
  const closeProduct = useAppStore((s) => s.closeProduct)
  const setCartOpen = useAppStore((s) => s.setCartOpen)
  const chainId = useAppStore((s) => s.chainId)
  const addLine = useCartStore((s) => s.addLine)

  const product = selectedProductId ? getProduct(selectedProductId) : undefined
  const chain = getChain(chainId)
  const price = useProductPrice(product?.basePrice ?? 0)
  const dep = product ? getDepartment(product.departmentId) : undefined

  if (!product) return null

  const handleAdd = () => {
    addLine({
      productId: product.id,
      name: product.name,
      price,
      imageUrl: product.imageUrl,
      qty: panelQty,
    })
    setCartOpen(true)
    closeProduct()
  }

  return (
  <>
      <button
        type="button"
        className="fixed inset-0 z-30 bg-black/25 backdrop-blur-[2px]"
        aria-label="סגור"
        onClick={closeProduct}
      />
      <aside
        className={`fixed z-40 w-[min(92vw,320px)] animate-none ${
          variant === 'cinematic'
            ? 'start-1/2 top-auto bottom-28 -translate-x-1/2 sm:bottom-32 sm:start-4 sm:translate-x-0 sm:top-24'
            : 'start-3 top-24 sm:start-4'
        }`}
      >
        <div className="overflow-hidden rounded-3xl border border-white/60 bg-white/92 shadow-2xl backdrop-blur-xl">
          <div className="relative aspect-square bg-slate-100">
            <img
              src={product.imageUrl}
              alt={product.name}
              className="h-full w-full object-cover"
            />
            <button
              type="button"
              onClick={closeProduct}
              className="absolute start-2 top-2 rounded-full bg-black/40 px-2.5 py-1 text-xs text-white"
            >
              סגור
            </button>
          </div>
          <div className="p-4 text-slate-900">
            <h3 className="text-lg font-bold leading-snug">{product.name}</h3>
            <p className="mt-1 text-sm text-slate-500">
              {product.description}
              {dep ? ` · ${dep.name}` : ''}
            </p>

            <div className="mt-3 flex items-end justify-between">
              <p className="text-2xl font-bold" style={{ color: chain.color }}>
                {formatILS(price)}
              </p>
              <span className="flex items-center gap-1 text-xs font-medium text-emerald-600">
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                במלאי
              </span>
            </div>

            <div className="mt-4 flex items-center justify-between gap-3">
              <span className="text-sm text-slate-500">כמות</span>
              <div className="flex items-center gap-2 rounded-full border border-slate-200 bg-white px-1">
                <button
                  type="button"
                  className="flex h-9 w-9 items-center justify-center rounded-full text-lg"
                  onClick={() => setPanelQty(panelQty - 1)}
                >
                  −
                </button>
                <span className="min-w-6 text-center font-semibold">{panelQty}</span>
                <button
                  type="button"
                  className="flex h-9 w-9 items-center justify-center rounded-full text-lg"
                  onClick={() => setPanelQty(panelQty + 1)}
                >
                  +
                </button>
              </div>
            </div>

            <button
              type="button"
              onClick={handleAdd}
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-2xl py-3.5 text-base font-bold text-white shadow-lg"
              style={{ backgroundColor: chain.color }}
            >
              <span aria-hidden>🛒</span>
              הוסף לסל
            </button>
          </div>
        </div>
      </aside>
    </>
  )
}