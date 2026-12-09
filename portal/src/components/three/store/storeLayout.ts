import type { DepartmentId } from '../../../types'

export type WalkZone = { minX: number; maxX: number; minZ: number; maxZ: number }

/** Walkable floor regions (union). Shelf volumes are excluded. */
export const WALK_ZONES: WalkZone[] = [
  { minX: -2.4, maxX: 2.4, minZ: -26, maxZ: 16 },
  { minX: -10.5, maxX: 10.5, minZ: 5.5, maxZ: 10.5 },
  { minX: -10.5, maxX: 10.5, minZ: -4.5, maxZ: -0.5 },
  { minX: -10.5, maxX: 10.5, minZ: -16.5, maxZ: -12.5 },
  { minX: -10.2, maxX: -2.6, minZ: 2.5, maxZ: 10 },
  { minX: 2.6, maxX: 10.2, minZ: 2.5, maxZ: 10 },
  { minX: -10.2, maxX: -2.6, minZ: -12, maxZ: -0.5 },
  { minX: 2.6, maxX: 10.2, minZ: -12, maxZ: -0.5 },
  { minX: -10.2, maxX: -2.6, minZ: -24, maxZ: -12.5 },
  { minX: 2.6, maxX: 10.2, minZ: -24, maxZ: -12.5 },
]

export const ENTRANCE_SPAWN = { x: 0, z: 13, yaw: 0 }

export const DEPARTMENT_SPAWNS: Record<
  DepartmentId,
  { x: number; z: number; yaw: number }
> = {
  produce: { x: -6.5, z: 7, yaw: Math.PI / 2 },
  bakery: { x: 6.5, z: 7, yaw: -Math.PI / 2 },
  dairy: { x: -6.5, z: -5, yaw: Math.PI / 2 },
  beverages: { x: 6.5, z: -5, yaw: -Math.PI / 2 },
  snacks: { x: -6.5, z: -17, yaw: Math.PI / 2 },
  household: { x: 6.5, z: -17, yaw: -Math.PI / 2 },
}

export function canWalkTo(x: number, z: number): boolean {
  return WALK_ZONES.some(
    (zone) => x >= zone.minX && x <= zone.maxX && z >= zone.minZ && z <= zone.maxZ,
  )
}

export const DEPARTMENT_ZONE_LABELS: Record<DepartmentId, { x: number; z: number }> = {
  produce: { x: -7.5, z: 8 },
  bakery: { x: 7.5, z: 8 },
  dairy: { x: -7.5, z: -4 },
  beverages: { x: 7.5, z: -4 },
  snacks: { x: -7.5, z: -16 },
  household: { x: 7.5, z: -16 },
}