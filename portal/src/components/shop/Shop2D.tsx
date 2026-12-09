import { useMemo, useState } from 'react'
import { DEPARTMENTS } from '../../data/departments'
import { CHAIN_BANNER, productsForChain } from '../../data/chainCatalog'
import { getChain } from '../../data/chains'
import { formatILS, useProductPrice } from '../../hooks/useProductPrice'
import { useAppStore } from '../../store/useAppStore'
import { useCartStore } from '../../store/useCartStore'
import type { DepartmentId, Product } from '../../types'

export function Shop2D() {
  const chainId = useAppStore((s) => s.chainId)
  const openProduct = useAppStore((s) => s.openProduct)
  const setCartOpen = useAppStore((s) => s.setCartOpen)
  const chain = getChain(chainId)
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState<DepartmentId | 'all'>('all')

  const catalog = useMemo(() => productsForChain(chainId), [chainId])
  const banner = CHAIN_BANNER[chainId]

  const filtered = useMemo(() => {
    return catalog.filter((p) => {
      if (category !== 'all' && p.departmentId !== category) return false
      if (!query.trim()) return true
      return p.name.includes(query.trim()) || p.description.includes(query.trim())
    })
  }, [query, category, catalog])

  const lines = useCartStore((s) => s.lines)
  const subtotal = useCartStore((s) => s.subtotal())
  const setQty = useCartStore((s) => s.setQty)

  return (
    <div className="shop-shell flex min-h-full flex-col pt-[4.5rem] lg:flex-row">
      <main className="min-w-0 flex-1 px-4 pb-28 lg:pb-8 lg:pe-0">
        <div
          className="mb-5 overflow-hidden rounded-2xl p-5 text-white shadow-md"
          style={{
            background: `linear-gradient(135deg, ${chain.color}, ${chain.color}cc)`,
          }}
        >
          <p className="text-sm font-medium text-white/90">{banner.title}</p>
          <p className="mt-1 text-xl font-bold sm:text-2xl">{banner.subtitle}</p>
        </div>

        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="חיפוש מוצרים, מותגים וקטגוריות..."
          className="shop-card mb-4 w-full rounded-2xl px-4 py-3 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-500/30"
        />

        <div className="mb-5 flex gap-2 overflow-x-auto pb-1">
          <CategoryChip
            active={category === 'all'}
            label="הכל"
            accent={chain.color}
            onClick={() => setCategory('all')}
          />
          {DEPARTMENTS.map((d) => (
            <CategoryChip
              key={d.id}
              active={category === d.id}
              label={d.name}
              accent={chain.color}
              onClick={() => setCategory(d.id)}
            />
          ))}
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3">
          {filtered.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              accent={chain.color}
              onOpen={() => openProduct(product.id)}
            />
          ))}
        </div>
        {filtered.length === 0 && (
          <p className="py-16 text-center text-slate-500">לא נמצאו מוצרים</p>
        )}

        <p className="pointer-events-none fixed start-1/2 bottom-6 z-20 -translate-x-1/2 rounded-full bg-slate-900/80 px-4 py-2 text-center text-xs font-medium text-white shadow-lg lg:bottom-8">
          שני מצבי קנייה · סל אחד משותף
        </p>
      </main>

      <aside className="shop-card fixed inset-x-0 bottom-0 z-10 flex max-h-[45vh] flex-col border-t border-slate-200 lg:static lg:max-h-none lg:w-80 lg:shrink-0 lg:rounded-none lg:border-s lg:border-t-0">
        <MobileCartBar
          onOpenCart={() => setCartOpen(true)}
          subtotal={subtotal}
          chainColor={chain.color}
        />
        <DesktopCartSidebar
          lines={lines}
          subtotal={subtotal}
          setQty={setQty}
          setCartOpen={setCartOpen}
          chainColor={chain.color}
        />
      </aside>
    </div>
  )
}

function CategoryChip({
  label,
  active,
  accent,
  onClick,
}: {
  label: string
  active: boolean
  accent: string
  onClick: () => void
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="shrink-0 rounded-full px-4 py-1.5 text-xs font-medium transition"
      style={{
        backgroundColor: active ? accent : '#fff',
        color: active ? '#fff' : '#475569',
        border: active ? 'none' : '1px solid #e2e8f0',
      }}
    >
      {label}
    </button>
  )
}

function ProductCard({
  product,
  accent,
  onOpen,
}: {
  product: Product
  accent: string
  onOpen: () => void
}) {
  const price = useProductPrice(product.basePrice)
  const addLine = useCartStore((s) => s.addLine)

  return (
    <article className="shop-card overflow-hidden rounded-2xl transition hover:shadow-md">
      <button type="button" onClick={onOpen} className="block w-full text-start">
        <img src={product.imageUrl} alt={product.name} className="aspect-square w-full object-cover" />
        <div className="p-3">
          {product.promo && (
            <span className="text-[10px] font-semibold" style={{ color: accent }}>
              {product.promo}
            </span>
          )}
          <h3 className="font-semibold leading-tight text-slate-900">{product.name}</h3>
          <p className="mt-2 text-lg font-bold" style={{ color: accent }}>
            {formatILS(price)}
          </p>
        </div>
      </button>
      <button
        type="button"
        className="w-full border-t border-slate-100 py-2.5 text-sm font-semibold"
        style={{ color: accent }}
        onClick={() =>
          addLine({
            productId: product.id,
            name: product.name,
            price,
            imageUrl: product.imageUrl,
          })
        }
      >
        הוסף לסל
      </button>
    </article>
  )
}

function MobileCartBar({
  subtotal,
  chainColor,
  onOpenCart,
}: {
  subtotal: number
  chainColor: string
  onOpenCart: () => void
}) {
  return (
    <div className="flex items-center justify-between px-4 py-3 lg:hidden">
      <span className="font-semibold">{formatILS(subtotal)}</span>
      <button
        type="button"
        onClick={onOpenCart}
        className="rounded-xl px-4 py-2 text-sm font-bold text-white"
        style={{ backgroundColor: chainColor }}
      >
        פתיחת סל
      </button>
    </div>
  )
}

function DesktopCartSidebar({
  lines,
  subtotal,
  setQty,
  setCartOpen,
  chainColor,
}: {
  lines: ReturnType<typeof useCartStore.getState>['lines']
  subtotal: number
  setQty: (id: string, qty: number) => void
  setCartOpen: (open: boolean) => void
  chainColor: string
}) {
  return (
    <div className="hidden flex-1 flex-col overflow-hidden lg:flex">
      <div className="border-b border-slate-200 px-4 py-3">
        <h2 className="font-bold text-slate-900">הסל שלי</h2>
        <p className="text-xs text-slate-500">מתעדכן בזמן אמת · מסונכרן עם הסופר התלת־ממדי</p>
      </div>
      <ul className="flex-1 overflow-y-auto px-3 py-2">
        {lines.length === 0 ? (
          <li className="py-8 text-center text-sm text-slate-500">הסל ריק</li>
        ) : (
          lines.map((line) => (
            <li key={line.productId} className="mb-2 flex gap-2 rounded-lg bg-slate-50 p-2 text-sm text-slate-900">
              <img src={line.imageUrl} alt="" className="h-12 w-12 rounded object-cover" />
              <div className="min-w-0 flex-1">
                <p className="truncate font-medium">{line.name}</p>
                <p className="text-slate-500">{formatILS(line.price * line.qty)}</p>
              </div>
              <div className="flex flex-col items-end gap-1 text-xs">
                <button type="button" onClick={() => setQty(line.productId, line.qty + 1)}>
                  +
                </button>
                <span>{line.qty}</span>
                <button type="button" onClick={() => setQty(line.productId, line.qty - 1)}>
                  −
                </button>
              </div>
            </li>
          ))
        )}
      </ul>
      <div className="border-t border-white/10 p-4">
        <div className="mb-3 flex justify-between font-semibold">
          <span>סה״כ</span>
          <span>{formatILS(subtotal)}</span>
        </div>
        <button
          type="button"
          onClick={() => setCartOpen(true)}
          className="w-full rounded-xl py-2.5 font-bold text-white"
          style={{ backgroundColor: chainColor }}
        >
          לתשלום
        </button>
      </div>
    </div>
  )
}