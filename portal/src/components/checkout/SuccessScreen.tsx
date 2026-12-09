import { getChain } from '../../data/chains'
import { useAppStore } from '../../store/useAppStore'

export function SuccessScreen() {
  const chainId = useAppStore((s) => s.chainId)
  const deliveryAddress = useAppStore((s) => s.deliveryAddress)
  const goToPicker = useAppStore((s) => s.goToPicker)
  const goToMap = useAppStore((s) => s.goToMap)
  const chain = getChain(chainId)

  return (
    <div className="flex min-h-full flex-col items-center justify-center px-6 pt-24 pb-12 text-center">
      <div
        className="mb-6 flex h-24 w-24 items-center justify-center rounded-full text-4xl"
        style={{
          background: `linear-gradient(135deg, ${chain.color}, ${chain.color}88)`,
          boxShadow: `0 0 48px ${chain.accentGlow}`,
        }}
      >
        ✓
      </div>
      <h1 className="text-3xl font-bold text-white">ההזמנה נקלטה</h1>
      <p className="mt-3 max-w-sm text-slate-400">
        {deliveryAddress
          ? `המשלוח בדרך אל ${deliveryAddress}`
          : 'ההזמנה הגיעה עד הדלת · דמו ללא תשלום אמיתי'}
      </p>
      <p className="mt-2 text-sm" style={{ color: chain.color }}>
        {chain.name} דרך פורטל
      </p>
      <div className="mt-10 flex w-full max-w-xs flex-col gap-3">
        <button
          type="button"
          onClick={goToMap}
          className="rounded-2xl py-3 font-semibold text-white"
          style={{ backgroundColor: chain.color }}
        >
          המשך קניות
        </button>
        <button
          type="button"
          onClick={goToPicker}
          className="rounded-2xl border border-white/15 py-3 text-slate-300"
        >
          החלפת רשת
        </button>
      </div>
    </div>
  )
}