import { DEPARTMENTS } from '../../data/departments'
import { getChain } from '../../data/chains'
import { useAppStore } from '../../store/useAppStore'
import type { DepartmentId } from '../../types'

export function DepartmentNav() {
  const departmentId = useAppStore((s) => s.departmentId)
  const enterDepartment = useAppStore((s) => s.enterDepartment)
  const backToMap = useAppStore((s) => s.backToMap)
  const screen = useAppStore((s) => s.screen)
  const chainId = useAppStore((s) => s.chainId)
  const chain = getChain(chainId)

  if (screen !== 'department' && screen !== 'map') return null

  return (
    <nav className="glass fixed inset-x-0 bottom-0 z-20 border-t border-white/10 px-2 py-2 pb-[max(0.5rem,env(safe-area-inset-bottom))]">
      <p className="mb-2 text-center text-[10px] text-slate-500 sm:text-xs">
        מסתובבים בין המחלקות
      </p>
      <div className="flex gap-1 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {screen === 'department' && (
          <button
            type="button"
            onClick={backToMap}
            className="shrink-0 rounded-xl border border-white/10 px-3 py-2 text-xs font-medium text-slate-300"
          >
            מפת חנות
          </button>
        )}
        {DEPARTMENTS.map((dep) => {
          const active = departmentId === dep.id && screen === 'department'
          return (
            <button
              key={dep.id}
              type="button"
              onClick={() =>
                screen === 'map' ? enterDepartment(dep.id) : enterDepartment(dep.id as DepartmentId)
              }
              className="shrink-0 rounded-xl px-3 py-2 text-xs font-medium transition"
              style={{
                backgroundColor: active ? `${chain.color}33` : 'rgba(255,255,255,0.06)',
                color: active ? chain.color : '#e2e8f0',
                borderWidth: active ? 1 : 0,
                borderColor: chain.color,
              }}
            >
              <span className="me-1" aria-hidden>
                {dep.icon}
              </span>
              {dep.name}
            </button>
          )
        })}
      </div>
    </nav>
  )
}