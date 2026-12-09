import { useEffect } from 'react'
import { useAppStore } from '../../../store/useAppStore'
import { usePlayerStore } from '../../../store/usePlayerStore'

/** Desktop: drag on canvas to look around (FPS style). */
export function PointerLook() {
  const screen = useAppStore((s) => s.screen)

  useEffect(() => {
    if (screen !== 'department' && screen !== 'map') return

    let dragging = false

    const onDown = (e: MouseEvent) => {
      if (e.button !== 0) return
      const t = e.target as HTMLElement
      if (t.closest('button, a, input, aside')) return
      dragging = true
    }
    const onUp = () => {
      dragging = false
    }
    const onMove = (e: MouseEvent) => {
      if (!dragging) return
      usePlayerStore.getState().addLook(e.movementX * 0.0025, e.movementY * 0.002)
    }

    window.addEventListener('mousedown', onDown)
    window.addEventListener('mouseup', onUp)
    window.addEventListener('mousemove', onMove)
    return () => {
      window.removeEventListener('mousedown', onDown)
      window.removeEventListener('mouseup', onUp)
      window.removeEventListener('mousemove', onMove)
    }
  }, [screen])

  return null
}