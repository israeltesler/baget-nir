import { useEffect, useRef, useState } from 'react'
import { useAppStore } from '../../store/useAppStore'
import { getChain } from '../../data/chains'

export function SceneTransition() {
  const screen = useAppStore((s) => s.screen)
  const departmentId = useAppStore((s) => s.departmentId)
  const chainId = useAppStore((s) => s.chainId)
  const chain = getChain(chainId)
  const [flash, setFlash] = useState(false)
  const prev = useRef({ screen, departmentId })

  useEffect(() => {
    const was3D =
      prev.current.screen === 'map' || prev.current.screen === 'department'
    const is3D = screen === 'map' || screen === 'department'
    const deptChanged =
      is3D && screen === 'department' && departmentId !== prev.current.departmentId
    const screenChanged = prev.current.screen !== screen

    prev.current = { screen, departmentId }

    if (!is3D && !was3D) return
    if (!screenChanged && !deptChanged) return

    setFlash(true)
    const id = window.setTimeout(() => setFlash(false), 420)
    return () => window.clearTimeout(id)
  }, [screen, departmentId])

  if (!flash) return null

  return (
    <div
      className="pointer-events-none fixed inset-0 z-30 animate-[portalFlash_0.42s_ease-out]"
      style={{
        background: `radial-gradient(circle at center, ${chain.color}55 0%, #0a0f14ee 70%)`,
      }}
      aria-hidden
    />
  )
}