import { useState } from 'react'

type DemoId = 'indoor' | 'splat'

const DEMOS: Record<
  DemoId,
  { title: string; subtitle: string; url: string; note: string }
> = {
  indoor: {
    title: 'סיור סריקה פנימית',
    subtitle: 'מצפה (ייבוא Matterport E57) — הליכה בין נקודות, דומה לסופר שנסרק',
    url: 'https://app.spacery.dev/s/bc8d61ff42cf/loomis-michael-telescope-observatory',
    note: 'כך ייראה סניף אמיתי אחרי סריקה LiDAR / Matterport: תאורה, פרספקטיבה ותחושת מקום.',
  },
  splat: {
    title: 'הליכה חופשית (Gaussian splat)',
    subtitle: 'גן — תנועה חופשית כמו במסדרון, מווידאו / צילום',
    url: 'https://app.spacery.dev/?demo=garden',
    note: 'אפשרות נוספת מסריקת וידאו מהטלפון: מראה «פרימיום» ופחות «משחק».',
  },
}

export function SpaceryScanDemo() {
  const [demo, setDemo] = useState<DemoId>('indoor')
  const active = DEMOS[demo]

  return (
    <div className="flex h-[100dvh] w-full flex-col bg-[#0a0f14] pt-14">
      <div className="border-b border-white/10 bg-slate-900/80 px-3 py-3 sm:px-4">
        <p className="text-center text-xs font-semibold text-amber-200/95 sm:text-sm">
          דוגמה בלבד · סריקת הסופר שלכם תחליף את החלל הזה בעתיד (Spacery)
        </p>
        <div className="mt-3 flex flex-wrap justify-center gap-2">
          {(Object.keys(DEMOS) as DemoId[]).map((id) => (
            <button
              key={id}
              type="button"
              onClick={() => setDemo(id)}
              className={`rounded-full px-3 py-1.5 text-xs font-semibold transition ${
                demo === id
                  ? 'bg-white text-slate-900 shadow'
                  : 'bg-white/10 text-slate-200 hover:bg-white/15'
              }`}
            >
              {DEMOS[id].title}
            </button>
          ))}
        </div>
        <p className="mt-2 text-center text-[11px] text-slate-400 sm:text-xs">
          {active.subtitle}
        </p>
      </div>

      <div className="relative min-h-0 flex-1">
        <iframe
          key={active.url}
          title={active.title}
          src={active.url}
          className="h-full w-full border-0 bg-black"
          allow="fullscreen; xr-spatial-tracking"
          allowFullScreen
        />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 bg-slate-900/90 px-3 py-2.5 text-xs text-slate-300 sm:px-4">
        <p className="max-w-xl leading-relaxed">{active.note}</p>
        <a
          href={active.url}
          target="_blank"
          rel="noopener noreferrer"
          className="shrink-0 rounded-full bg-white/10 px-3 py-1.5 font-semibold text-white hover:bg-white/20"
        >
          פתיחה בחלון חדש
        </a>
      </div>
    </div>
  )
}