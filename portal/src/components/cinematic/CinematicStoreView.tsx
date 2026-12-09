import { useMemo, useState, type CSSProperties, type ReactNode } from 'react'
import { productsForChain } from '../../data/chainCatalog'
import { CINEMATIC_SCENES, ENTRANCE_IMAGE } from '../../data/cinematicScenes'
import { getChain } from '../../data/chains'
import { getProduct } from '../../data/products'
import { formatILS, useProductPrice } from '../../hooks/useProductPrice'
import { useAppStore } from '../../store/useAppStore'

export function CinematicDepartmentView() {
  const departmentId = useAppStore((s) => s.departmentId)
  const chainId = useAppStore((s) => s.chainId)
  const openProduct = useAppStore((s) => s.openProduct)
  const chain = getChain(chainId)

  if (!departmentId) return null

  const scene = CINEMATIC_SCENES[departmentId]
  const catalog = useMemo(() => productsForChain(chainId), [chainId])

  const resolveProduct = (id: string) =>
    catalog.find((p) => p.id === id) ?? getProduct(id)

  return (
    <div className="relative h-full w-full overflow-hidden">
      <CinematicBackdrop image={scene.image} kenBurns>
        <div className="cinematic-vignette pointer-events-none absolute inset-0" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/25" />
      </CinematicBackdrop>

      {scene.promo && (
        <PromoPanel className="pointer-events-none absolute top-[4.75rem] z-10 max-w-[14rem] sm:max-w-xs" style={{ insetInlineEnd: '1rem' }}>
          <p className="text-[10px] font-medium text-emerald-100/90">{scene.promo.label}</p>
          <p className="mt-0.5 text-sm font-bold leading-snug text-white sm:text-base">
            {scene.promo.title}
          </p>
        </PromoPanel>
      )}

      {scene.hotspots.map((hs) => {
        const product = resolveProduct(hs.productId)
        if (!product) return null
        return (
          <HotspotButton
            key={hs.productId}
            x={hs.x}
            y={hs.y}
            accent={chain.color}
            label={product.name}
            onClick={() => openProduct(hs.productId)}
          />
        )
      })}

      {scene.caption && (
        <p className="pointer-events-none absolute start-0 end-0 bottom-[5.5rem] z-10 px-6 text-center text-sm font-medium text-white/95 drop-shadow-md sm:text-base">
          {scene.caption}
        </p>
      )}
    </div>
  )
}

export function CinematicMapView() {
  const enterDepartment = useAppStore((s) => s.enterDepartment)

  return (
    <div className="relative h-full w-full overflow-hidden">
      <CinematicBackdrop image={ENTRANCE_IMAGE} kenBurns>
        <div className="cinematic-vignette pointer-events-none absolute inset-0" />
      </CinematicBackdrop>
      <p className="pointer-events-none absolute start-0 end-0 bottom-[5.5rem] z-10 px-6 text-center text-sm font-medium text-white/95 drop-shadow-md">
        בחרו מחלקה בשורה למטה — או{' '}
        <button
          type="button"
          onClick={() => enterDepartment('produce')}
          className="pointer-events-auto font-bold underline decoration-white/60 underline-offset-4"
        >
          התחילו בפירות וירקות
        </button>
      </p>
    </div>
  )
}

function CinematicBackdrop({
  image,
  children,
  kenBurns,
}: {
  image: string
  children?: ReactNode
  kenBurns?: boolean
}) {
  return (
    <div className="absolute inset-0 flex items-center justify-center">
      <div
        className={`absolute inset-0 bg-cover bg-center ${kenBurns ? 'cinematic-kenburns' : ''}`}
        style={{ backgroundImage: `url(${image})` }}
        role="img"
        aria-hidden
      />
      {children && (
        <div className="relative z-[1] flex flex-col items-center justify-center px-6">
          {children}
        </div>
      )}
    </div>
  )
}

function HotspotButton({
  x,
  y,
  label,
  accent,
  onClick,
}: {
  x: number
  y: number
  label: string
  accent: string
  onClick: () => void
}) {
  const [hover, setHover] = useState(false)

  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      className="hotspot-pulse absolute z-20 -translate-x-1/2 -translate-y-1/2"
      style={{ left: `${x}%`, top: `${y}%` }}
    >
      <span
        className="flex h-4 w-4 items-center justify-center rounded-full border-2 border-white shadow-lg sm:h-5 sm:w-5"
        style={{ backgroundColor: accent }}
      />
      {hover && (
        <span className="absolute start-1/2 top-full mt-2 -translate-x-1/2 whitespace-nowrap rounded-lg bg-black/75 px-2 py-1 text-[11px] font-medium text-white backdrop-blur-sm">
          {label}
        </span>
      )}
    </button>
  )
}

function PromoPanel({
  children,
  className,
  style,
}: {
  children: ReactNode
  className?: string
  style?: CSSProperties
}) {
  return (
    <div
      className={`rounded-2xl bg-emerald-700/90 px-4 py-3 shadow-lg backdrop-blur-sm ${className ?? ''}`}
      style={style}
    >
      {children}
    </div>
  )
}

/** Floating product chip like the reference video (top area). */
export function CinematicProductChip({ productId }: { productId: string }) {
  const product = getProduct(productId)
  const chainId = useAppStore((s) => s.chainId)
  const chain = getChain(chainId)
  const price = useProductPrice(product?.basePrice ?? 0)

  if (!product) return null

  return (
    <div
      className="glass-light pointer-events-none fixed top-[4.5rem] z-30 flex max-w-[11rem] items-center gap-2 rounded-2xl p-2 shadow-xl sm:max-w-xs"
      style={{ insetInlineStart: '1rem' }}
    >
      <img src={product.imageUrl} alt="" className="h-11 w-11 rounded-xl object-cover" />
      <div className="min-w-0 text-start">
        <p className="truncate text-xs font-semibold text-slate-800">{product.name}</p>
        <p className="text-sm font-bold" style={{ color: chain.color }}>
          {formatILS(price)}
        </p>
      </div>
    </div>
  )
}