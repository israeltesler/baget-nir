/** Axis-aligned shelf blocks (xz plane) the player cannot enter. */
export type Collider = { minX: number; maxX: number; minZ: number; maxZ: number }

export const AISLE_COLLIDERS: Collider[] = [
  { minX: -5.2, maxX: -2.6, minZ: -12, maxZ: 8 },
  { minX: 2.6, maxX: 5.2, minZ: -12, maxZ: 8 },
  { minX: -2.3, maxX: 2.3, minZ: -12.5, maxZ: -10.8 },
]

const PLAYER_R = 0.38

export function canWalkTo(x: number, z: number): boolean {
  if (x < -2.35 || x > 2.35 || z < -11.5 || z > 7.5) return false
  for (const c of AISLE_COLLIDERS) {
    if (x + PLAYER_R > c.minX && x - PLAYER_R < c.maxX && z + PLAYER_R > c.minZ && z - PLAYER_R < c.maxZ) {
      return false
    }
  }
  return true
}