import type { Product } from '../../../types'
import { ProductBox } from './ProductBox'

export function ProduceDisplay({
  products,
  accent,
  onSelect,
}: {
  products: Product[]
  accent: string
  onSelect: (id: string) => void
}) {
  return (
    <group position={[0, 0, -3.6]}>
      <mesh position={[-2, 0.35, 0]} castShadow>
        <boxGeometry args={[2.8, 0.7, 1.4]} />
        <meshStandardMaterial color="#a16207" roughness={0.9} />
      </mesh>
      <mesh position={[2, 0.35, 0]} castShadow>
        <boxGeometry args={[2.8, 0.7, 1.4]} />
        <meshStandardMaterial color="#a16207" roughness={0.9} />
      </mesh>
      <mesh position={[0, 0.05, 0]}>
        <boxGeometry args={[7, 0.08, 2]} />
        <meshStandardMaterial color={accent} emissive={accent} emissiveIntensity={0.08} />
      </mesh>
      {products.slice(0, 6).map((product, i) => {
        const col = i % 3
        const row = Math.floor(i / 3)
        return (
          <group
            key={product.id}
            position={[-2.2 + col * 2.2, 0.75 + row * 0.05, -0.2 + row * 0.9]}
          >
            <ProductBox product={product} onClick={() => onSelect(product.id)} />
          </group>
        )
      })}
    </group>
  )
}