import type { Product } from '../../../types'
import { ProductBox } from './ProductBox'

function SideGondola({
  x,
  products,
  onSelect,
}: {
  x: number
  products: Product[]
  onSelect: (id: string) => void
}) {
  const shelves = [0.45, 1.15, 1.85]
  return (
    <group position={[x, 0, -2]}>
      <mesh position={[0, 1.1, 0]} castShadow>
        <boxGeometry args={[1.6, 2.2, 0.65]} />
        <meshStandardMaterial color="#f8fafc" roughness={0.4} />
      </mesh>
      {shelves.map((y, si) => (
        <group key={y}>
          <mesh position={[0, y, 0.12]}>
            <boxGeometry args={[1.45, 0.04, 0.5]} />
            <meshStandardMaterial color="#e2e8f0" />
          </mesh>
          {products.slice(si * 2, si * 2 + 2).map((p, i) => (
            <group key={p.id} position={[-0.42 + i * 0.84, y + 0.05, 0.38]}>
              <ProductBox product={p} onClick={() => onSelect(p.id)} />
            </group>
          ))}
        </group>
      ))}
    </group>
  )
}

export function GondolaAisle({
  products,
  onSelect,
}: {
  products: Product[]
  onSelect: (id: string) => void
}) {
  const half = Math.ceil(products.length / 2)
  return (
    <>
      <SideGondola x={-3.85} products={products.slice(0, half)} onSelect={onSelect} />
      <SideGondola x={3.85} products={products.slice(half)} onSelect={onSelect} />
    </>
  )
}