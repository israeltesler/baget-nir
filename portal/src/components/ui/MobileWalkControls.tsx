import { useRef } from 'react'
import { useAppStore } from '../../store/useAppStore'
import { usePlayerStore } from '../../store/usePlayerStore'

export function MobileWalkControls() {
  const screen = useAppStore((s) => s.screen)
  if (screen !== 'department' && screen !== 'map') return null

  return (
    <div className="pointer-events-none fixed inset-0 z-20 touch-none">
      <MoveStick />
      <LookPad />
      <p className="pointer-events-none absolute bottom-[5.5rem] start-0 end-0 px-4 text-center text-[11px] text-white/90 drop-shadow-md">
        גרירה בצד שמאל לתזוזה · בצד ימין להסתכלות
      </p>
    </div>
  )
}

function MoveStick() {
  const stickRef = useRef<HTMLDivElement>(null)
  const origin = useRef<{ x: number; y: number } | null>(null)
  const active = useRef(false)

  const handleEnd = () => {
    active.current = false
    origin.current = null
    usePlayerStore.getState().setMove(0, 0)
    if (stickRef.current) stickRef.current.style.transform = 'translate(0px, 0px)'
  }

  return (
    <div
      className="pointer-events-auto absolute bottom-28 start-6 h-28 w-28 rounded-full border border-white/25 bg-black/25 backdrop-blur-sm"
      onPointerDown={(e) => {
        active.current = true
        origin.current = { x: e.clientX, y: e.clientY }
        ;(e.target as HTMLElement).setPointerCapture(e.pointerId)
      }}
      onPointerMove={(e) => {
        if (!active.current || !origin.current) return
        const dx = e.clientX - origin.current.x
        const dy = e.clientY - origin.current.y
        const max = 42
        const cx = Math.max(-max, Math.min(max, dx))
        const cy = Math.max(-max, Math.min(max, dy))
        if (stickRef.current) {
          stickRef.current.style.transform = `translate(${cx}px, ${cy}px)`
        }
        usePlayerStore.getState().setMove(-cy / max, cx / max)
      }}
      onPointerUp={handleEnd}
      onPointerCancel={handleEnd}
    >
      <div
        ref={stickRef}
        className="absolute start-1/2 top-1/2 h-12 w-12 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/50 shadow-lg"
      />
    </div>
  )
}

function LookPad() {
  const last = useRef<{ x: number; y: number } | null>(null)

  return (
    <div
      className="pointer-events-auto absolute bottom-24 end-0 top-24 w-[42%] opacity-0"
      onPointerDown={(e) => {
        last.current = { x: e.clientX, y: e.clientY }
        ;(e.target as HTMLElement).setPointerCapture(e.pointerId)
      }}
      onPointerMove={(e) => {
        if (!last.current) return
        const dx = e.clientX - last.current.x
        const dy = e.clientY - last.current.y
        last.current = { x: e.clientX, y: e.clientY }
        usePlayerStore.getState().addLook(dx * 0.004, dy * 0.003)
      }}
      onPointerUp={() => {
        last.current = null
      }}
    />
  )
}