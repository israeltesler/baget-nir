import { create } from 'zustand'
import type { DepartmentId } from '../types'
import {
  DEPARTMENT_SPAWNS,
  ENTRANCE_PITCH,
  ENTRANCE_SPAWN,
} from '../components/three/store/storeLayout'

interface PlayerState {
  x: number
  z: number
  yaw: number
  pitch: number
  forward: number
  right: number
  walking: boolean
  reset: () => void
  teleportEntrance: () => void
  teleportDepartment: (id: DepartmentId) => void
  setMove: (forward: number, right: number) => void
  addLook: (dyaw: number, dpitch: number) => void
  setPosition: (x: number, z: number) => void
}

export const usePlayerStore = create<PlayerState>((set) => ({
  x: ENTRANCE_SPAWN.x,
  z: ENTRANCE_SPAWN.z,
  yaw: ENTRANCE_SPAWN.yaw,
  pitch: 0,
  forward: 0,
  right: 0,
  walking: false,
  reset: () =>
    set({
      x: ENTRANCE_SPAWN.x,
      z: ENTRANCE_SPAWN.z,
      yaw: ENTRANCE_SPAWN.yaw,
      pitch: 0,
      forward: 0,
      right: 0,
      walking: false,
    }),
  teleportEntrance: () =>
    set({
      x: ENTRANCE_SPAWN.x,
      z: ENTRANCE_SPAWN.z,
      yaw: ENTRANCE_SPAWN.yaw,
      pitch: ENTRANCE_PITCH,
      forward: 0,
      right: 0,
    }),
  teleportDepartment: (id) => {
    const s = DEPARTMENT_SPAWNS[id]
    set({
      x: s.x,
      z: s.z,
      yaw: s.yaw,
      pitch: 0,
      forward: 0,
      right: 0,
    })
  },
  setMove: (forward, right) =>
    set({ forward, right, walking: Math.abs(forward) + Math.abs(right) > 0.05 }),
  addLook: (dyaw, dpitch) =>
    set((s) => ({
      yaw: s.yaw - dyaw,
      pitch: Math.max(-0.35, Math.min(0.35, s.pitch - dpitch)),
    })),
  setPosition: (x, z) => set({ x, z }),
}))

export const EYE_HEIGHT = 1.68