import { CHAINS } from '../../data/chains'
import { ENTRANCE_IMAGE } from '../../data/cinematicScenes'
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
    <div className="relative flex min-h-[100dvh] flex-col justify-end overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center cinematic-kenburns"
        style={{ backgroundImage: `url(${ENTRANCE_IMAGE})` }}
        aria-hidden
      />
      <div className="cinematic-vignette pointer-events-none absolute inset-0" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/20" />

      <p className="pointer-events-none absolute start-0 end-0 top-[18%] z-10 px-6 text-center text-xs font-medium text-white/80">
        העתיד של הקניות כבר כאן
      </p>
      <h1 className="pointer-events-none absolute start-0 end-0 top-[22%] z-10 px-4 text-center text-3xl font-bold leading-tight text-white drop-shadow-lg sm:text-4xl">
        הסופרמרקט
        <br />
        הווירטואלי
      </h1>

      <div className="relative z-10 mx-auto w-full max-w-lg rounded-t-3xl bg-gradient-to-t from-[#0a0f14] via-[#0a0f14ee] to-transparent px-5 pb-10 pt-8">
        <p className="mb-3 text-center text-sm text-slate-400">סופר אחד · אינסוף חנויות</p>

        <div className="space-y-2">
          {CHAINS.map((chain) => {
            const selected = chainId === chain.id
            return (
              <button
                key={chain.id}
                type="button"
                onClick={() => setChain(chain.id as ChainId)}
                className="glass flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-start transition hover:border-white/20"
                style={{
                  borderColor: selected ? chain.color : undefined,
                  boxShadow: selected ? `0 0 24px ${chain.accentGlow}` : undefined,
                }}
              >
                <span
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-lg font-bold text-white"
                  style={{ backgroundColor: chain.color }}
                >
                  {chain.name.slice(0, 1)}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="font-semibold text-white">{chain.name}</p>
                  <p className="text-xs text-slate-400">{chain.tagline}</p>
                </div>
              </button>
            )
          })}
        </div>

        <label className="mt-6 block">
          <span className="text-xs text-slate-500">כתובת למשלוח (אופציונלי)</span>
          <input
            type="text"
            value={deliveryAddress}
            onChange={(e) => setDeliveryAddress(e.target.value)}
            placeholder="רחוב, עיר..."
            className="glass mt-2 w-full rounded-xl border-white/10 bg-transparent px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-teal-500/50"
          />
        </label>

        <button
          type="button"
          onClick={goToMap}
          className="mt-6 w-full rounded-2xl py-3.5 text-base font-bold text-white shadow-lg transition active:scale-[0.98]"
          style={{
            background: `linear-gradient(135deg, ${active.color}, #0f766e)`,
            boxShadow: `0 8px 32px ${active.accentGlow}`,
          }}
        >
          כניסה לחנות
        </button>
      </div>
    </div>
  )
}