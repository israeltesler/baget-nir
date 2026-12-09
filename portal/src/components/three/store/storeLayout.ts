import type { DepartmentId } from '../../../types'

export type WalkZone = { minX: number; maxX: number; minZ: number; maxZ: number }

/** Walkable floor inside CC0 Supermarket Operations (×3 scale). */
export const WALK_ZONES: WalkZone[] = [
  { minX: -6.5, maxX: 6.5, minZ: -5.8, maxZ: 5.8 },
]

/** Center aisle, facing the checkout end of the CC0 layout. */
export const ENTRANCE_SPAWN = { x: 0, z: -1.2, yaw: 0 }

/** Applied once on spawn (radians, negative = look slightly down). */
export const ENTRANCE_PITCH = -0.12

export const DEPARTMENT_SPAWNS: Record<
  DepartmentId,
  { x: number; z: number; yaw: number }
> = {
  produce: { x: -4.2, z: 3.2, yaw: Math.PI / 2 },
  bakery: { x: 4.2, z: 3.2, yaw: -Math.PI / 2 },
  dairy: { x: -4.2, z: 0.5, yaw: Math.PI / 2 },
  beverages: { x: 4.2, z: 0.5, yaw: -Math.PI / 2 },
  snacks: { x: -4.2, z: -2.8, yaw: Math.PI / 2 },
  household: { x: 4.2, z: -2.8, yaw: -Math.PI / 2 },
}

export function canWalkTo(x: number, z: number): boolean {
  return WALK_ZONES.some(
    (zone) => x >= zone.minX && x <= zone.maxX && z >= zone.minZ && z <= zone.maxZ,
  )
}

export const DEPARTMENT_ZONE_LABELS: Record<DepartmentId, { x: number; z: number }> = {
  produce: { x: -5, z: 3.5 },
  bakery: { x: 5, z: 3.5 },
  dairy: { x: -5, z: 0.8 },
  beverages: { x: 5, z: 0.8 },
  snacks: { x: -5, z: -2.5 },
  household: { x: 5, z: -2.5 },
}