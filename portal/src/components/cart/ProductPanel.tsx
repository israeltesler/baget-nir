import { getProduct } from '../../data/products'
import { formatILS, useProductPrice } from '../../hooks/useProductPrice'
import { getChain } from '../../data/chains'
import { useAppStore } from '../../store/useAppStore'
import { useCartStore } from '../../store/useCartStore'

export function ProductPanel() {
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
    <div className="fixed inset-x-0 bottom-0 z-30 px-4 pb-6 pt-2 sm:px-6">
      <button
        type="button"
        className="fixed inset-0 -z-10 bg-black/40"
        aria-label="סגור"
        onClick={closeProduct}
      />
      <div className="glass-strong mx-auto max-w-lg overflow-hidden rounded-3xl shadow-2xl">
        <div className="relative h-40 sm:h-48">
          <img
            src={product.imageUrl}
            alt={product.name}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0f14] via-transparent to-transparent" />
          <button
            type="button"
            onClick={closeProduct}
            className="absolute start-3 top-3 rounded-full bg-black/50 px-3 py-1 text-sm"
          >
            סגור
          </button>
        </div>
        <div className="p-5">
          {product.promo && (
            <span
              className="mb-2 inline-block rounded-full px-3 py-0.5 text-xs font-semibold text-white"
              style={{ backgroundColor: chain.color }}
            >
              {product.promo}
            </span>
          )}
          <h3 className="text-xl font-bold">{product.name}</h3>
          <p className="mt-1 text-sm text-slate-400">{product.description}</p>
          <p className="mt-3 text-2xl font-bold" style={{ color: chain.color }}>
            {formatILS(price)}
          </p>

          <div className="mt-5 flex items-center gap-4">
            <div className="flex items-center gap-2 rounded-xl bg-white/10 p-1">
              <button
                type="button"
                className="flex h-10 w-10 items-center justify-center rounded-lg"
                onClick={() => setPanelQty(panelQty - 1)}
              >
                −
              </button>
              <span className="min-w-8 text-center font-semibold">{panelQty}</span>
              <button
                type="button"
                className="flex h-10 w-10 items-center justify-center rounded-lg"
                onClick={() => setPanelQty(panelQty + 1)}
              >
                +
              </button>
            </div>
            <button
              type="button"
              onClick={handleAdd}
              className="flex-1 rounded-2xl py-3 font-bold text-white"
              style={{ backgroundColor: chain.color }}
            >
              הוסף לסל
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}