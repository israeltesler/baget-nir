import { CHAINS } from '../../data/chains'
import { useAppStore } from '../../store/useAppStore'
import type { ChainId } from '../../types'

export function ChainPicker() {
  const chainId = useAppStore((s) => s.chainId)
  const setChain = useAppStore((s) => s.setChain)
  const deliveryAddress = useAppStore((s) => s.deliveryAddress)
  const setDeliveryAddress = useAppStore((s) => s.setDeliveryAddress)
  const goToMap = useAppStore((s) => s.goToMap)
  const active = CHAINS.find((c) => c.id === chainId) ?? CHAINS[0]

  return (
    <div className="relative flex min-h-full flex-col justify-end overflow-hidden pb-10 pt-24">
      <div
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{
          background: `
            radial-gradient(ellipse 80% 50% at 50% 0%, rgba(13,148,136,0.25), transparent),
            radial-gradient(ellipse 60% 40% at 80% 100%, rgba(37,99,235,0.15), transparent),
            linear-gradient(180deg, #0a0f14 0%, #121a22 100%)
          `,
        }}
      />
      <div className="pointer-events-none absolute start-1/4 top-1/4 h-64 w-64 rounded-full bg-teal-500/10 blur-3xl" />
      <div className="pointer-events-none absolute end-0 bottom-1/3 h-48 w-48 rounded-full bg-blue-500/10 blur-3xl" />

      <div className="relative z-10 mx-auto w-full max-w-lg px-5">
        <p className="mb-2 text-center text-xs font-medium tracking-widest text-teal-400/90">
          PORTAL
        </p>
        <h1 className="text-center text-3xl font-bold leading-tight text-white sm:text-4xl">
          הסופרמרקט הווירטואלי
        </h1>
        <p className="mt-3 text-center text-base text-slate-400">
          העתיד של הקניות כבר כאן ·{' '}
          <span className="text-slate-200">סופר אחד · אינסוף חנויות</span>
        </p>
        <p className="mt-6 text-center text-lg font-medium text-white/90">
          מהספה, מהטלפון, מכל מקום
        </p>

        <div className="mt-10 space-y-3">
          <p className="text-sm font-medium text-slate-300">בחרו רשת</p>
          {CHAINS.map((chain) => {
            const selected = chainId === chain.id
            return (
              <button
                key={chain.id}
                type="button"
                onClick={() => setChain(chain.id as ChainId)}
                className="glass flex w-full items-center gap-4 rounded-2xl px-4 py-4 text-start transition hover:border-white/20"
                style={{
                  borderColor: selected ? chain.color : undefined,
                  boxShadow: selected ? `0 0 32px ${chain.accentGlow}` : undefined,
                }}
              >
                <span
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-lg font-bold text-white"
                  style={{ backgroundColor: chain.color }}
                >
                  {chain.name.slice(0, 1)}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="font-semibold text-white">{chain.name}</p>
                  <p className="text-sm text-slate-400">{chain.tagline}</p>
                </div>
                {selected && (
                  <span className="text-sm font-medium" style={{ color: chain.color }}>
                    נבחר
                  </span>
                )}
              </button>
            )
          })}
        </div>

        <label className="mt-8 block">
          <span className="text-sm text-slate-400">כתובת למשלוח (אופציונלי)</span>
          <input
            type="text"
            value={deliveryAddress}
            onChange={(e) => setDeliveryAddress(e.target.value)}
            placeholder="רחוב, עיר..."
            className="glass mt-2 w-full rounded-xl border-white/10 bg-transparent px-4 py-3 text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-teal-500/50"
          />
        </label>

        <button
          type="button"
          onClick={goToMap}
          className="mt-8 w-full rounded-2xl py-4 text-lg font-bold text-white shadow-lg transition active:scale-[0.98]"
          style={{
            background: `linear-gradient(135deg, ${active.color}, #0f766e)`,
            boxShadow: `0 8px 40px ${active.accentGlow}`,
          }}
        >
          כניסה לחנות
        </button>
      </div>
    </div>
  )
}