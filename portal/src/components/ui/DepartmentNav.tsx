import { DEPARTMENTS } from '../../data/departments'
import { useAppStore } from '../../store/useAppStore'
import type { DepartmentId } from '../../types'

export function DepartmentNav() {
  const departmentId = useAppStore((s) => s.departmentId)
  const enterDepartment = useAppStore((s) => s.enterDepartment)
  const backToMap = useAppStore((s) => s.backToMap)
  const screen = useAppStore((s) => s.screen)

  if (screen !== 'department' && screen !== 'map') return null

  return (
    <nav className="dept-nav fixed inset-x-0 bottom-0 z-20 px-3 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
      <div className="flex gap-1.5 overflow-x-auto pb-0.5 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {screen === 'department' && (
          <button
            type="button"
            onClick={backToMap}
            className="dept-pill-idle shrink-0 rounded-full px-3 py-2.5 text-xs font-semibold"
          >
            כניסה
          </button>
        )}
        {DEPARTMENTS.map((dep) => {
          const active = departmentId === dep.id && screen === 'department'
          return (
            <button
              key={dep.id}
              type="button"
              onClick={() => enterDepartment(dep.id as DepartmentId)}
              className={`dept-pill shrink-0 rounded-full px-4 py-2.5 text-xs font-semibold transition sm:text-sm ${
                active ? 'dept-pill-active' : 'dept-pill-idle'
              }`}
            >
              {dep.name}
            </button>
          )
        })}
      </div>
    </nav>
  )
}