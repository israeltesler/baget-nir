import { Suspense } from 'react'
import type { Product } from '../../../types'
import type { DepartmentId } from '../../../types'
import { BakeryDisplay } from './BakeryDisplay'
import { FridgeWall } from './FridgeWall'
import { GondolaAisle } from './GondolaAisle'
import { ProduceDisplay } from './ProduceDisplay'

/** Long walkable aisle with fixtures along the path. */
export function WalkableAisleWorld({
  departmentId,
  products,
  accent,
  onSelect,
}: {
  departmentId: DepartmentId
  products: Product[]
  accent: string
  onSelect: (id: string) => void
}) {
  return (
    <group>
      {/* Side shelving runs */}
      <group position={[0, 0, -2]}>
        <Suspense fallback={null}>
          <FixtureChunk id={departmentId} products={products.slice(0, 4)} accent={accent} onSelect={onSelect} />
        </Suspense>
      </group>
      <group position={[0, 0, -6]}>
        <Suspense fallback={null}>
          <FixtureChunk
            id={departmentId}
            products={products.slice(0, 6)}
            accent={accent}
            onSelect={onSelect}
            main
          />
        </Suspense>
      </group>
      <group position={[0, 0, -10]}>
        <Suspense fallback={null}>
          <FixtureChunk id={departmentId} products={products.slice(2, 8)} accent={accent} onSelect={onSelect} endCap />
        </Suspense>
      </group>

      {/* Overhead aisle signs */}
      {[ -2, -6, -10].map((z) => (
        <mesh key={z} position={[0, 2.8, z]}>
          <boxGeometry args={[1.8, 0.35, 0.08]} />
          <meshStandardMaterial color={accent} emissive={accent} emissiveIntensity={0.35} />
        </mesh>
      ))}
    </group>
  )
}

function FixtureChunk({
  id,
  products,
  accent,
  onSelect,
  main,
  endCap,
}: {
  id: DepartmentId
  products: Product[]
  accent: string
  onSelect: (id: string) => void
  main?: boolean
  endCap?: boolean
}) {
  if (main && (id === 'dairy' || id === 'beverages')) {
    return <FridgeWall products={products} accent={accent} onSelect={onSelect} />
  }
  if (endCap && id === 'produce') {
    return <ProduceDisplay products={products} accent={accent} onSelect={onSelect} />
  }
  if (main && id === 'bakery') {
    return <BakeryDisplay products={products} onSelect={onSelect} />
  }
  return <GondolaAisle products={products} onSelect={onSelect} />
}