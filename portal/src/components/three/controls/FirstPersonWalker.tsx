import { useFrame, useThree } from '@react-three/fiber'
import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { EYE_HEIGHT, usePlayerStore } from '../../../store/usePlayerStore'
import { useAppStore } from '../../../store/useAppStore'
import { canWalkTo } from './WalkColliders'

const keys = { w: false, a: false, s: false, d: false }

export function FirstPersonWalker() {
  const departmentId = useAppStore((s) => s.departmentId)
  const screen = useAppStore((s) => s.screen)
  const { camera } = useThree()
  const walkPhase = useRef(0)

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      const k = e.key.toLowerCase()
      if (k in keys) keys[k as keyof typeof keys] = true
    }
    const up = (e: KeyboardEvent) => {
      const k = e.key.toLowerCase()
      if (k in keys) keys[k as keyof typeof keys] = false
    }
    window.addEventListener('keydown', down)
    window.addEventListener('keyup', up)
    return () => {
      window.removeEventListener('keydown', down)
      window.removeEventListener('keyup', up)
    }
  }, [])

  useEffect(() => {
    const player = usePlayerStore.getState()
    if (screen === 'department' && departmentId) {
      player.teleportDepartment(departmentId)
    } else {
      player.teleportEntrance()
    }
  }, [departmentId, screen])

  useFrame((_, delta) => {
    const store = usePlayerStore.getState()
    const forward =
      store.forward + (keys.w ? 1 : 0) - (keys.s ? 1 : 0)
    const right = store.right + (keys.d ? 1 : 0) - (keys.a ? 1 : 0)

    const moving = Math.hypot(forward, right) > 0.05
    usePlayerStore.setState({ walking: moving })

    if (moving) walkPhase.current += delta * 9
    else walkPhase.current *= 0.9

    const speed = 3.45 * delta
    const yaw = store.yaw
    const dx = (Math.sin(yaw) * forward + Math.cos(yaw) * right) * speed
    const dz = (Math.cos(yaw) * forward - Math.sin(yaw) * right) * speed

    let nx = store.x + dx
    let nz = store.z + dz
    if (!canWalkTo(nx, nz)) {
      if (canWalkTo(nx, store.z)) nz = store.z
      else if (canWalkTo(store.x, nz)) nx = store.x
      else {
        nx = store.x
        nz = store.z
      }
    }

    usePlayerStore.setState({ x: nx, z: nz })

    const bob = moving ? Math.sin(walkPhase.current) * 0.04 : 0
    camera.position.set(nx, EYE_HEIGHT + bob, nz)

    const euler = new THREE.Euler(store.pitch, yaw, 0, 'YXZ')
    camera.rotation.copy(euler)
  })

  return null
}