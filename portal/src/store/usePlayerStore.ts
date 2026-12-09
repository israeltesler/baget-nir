import { create } from 'zustand'

const SPAWN = { x: 0, z: 5.5, yaw: 0 }

interface PlayerState {
  x: number
  z: number
  yaw: number
  pitch: number
  forward: number
  right: number
  walking: boolean
  reset: () => void
  setMove: (forward: number, right: number) => void
  addLook: (dyaw: number, dpitch: number) => void
  setPosition: (x: number, z: number) => void
}

export const usePlayerStore = create<PlayerState>((set) => ({
  x: SPAWN.x,
  z: SPAWN.z,
  yaw: SPAWN.yaw,
  pitch: 0,
  forward: 0,
  right: 0,
  walking: false,
  reset: () =>
    set({
      x: SPAWN.x,
      z: SPAWN.z,
      yaw: SPAWN.yaw,
      pitch: 0,
      forward: 0,
      right: 0,
      walking: false,
    }),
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