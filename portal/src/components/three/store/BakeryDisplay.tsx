import type { Product } from '../../../types'
import { ProductBox } from './ProductBox'

export function BakeryDisplay({
  products,
  onSelect,
}: {
  products: Product[]
  onSelect: (id: string) => void
}) {
  return (
    <group position={[0, 0, -3.8]}>
    <mesh position={[0, 0.85, 0]} castShadow receiveShadow>
      <boxGeometry args={[6.5, 1.7, 1.1]} />
      <meshStandardMaterial color="#d4a574" roughness={0.85} />
    </mesh>
    <pointLight position={[0, 2.2, 1.5]} intensity={1.2} color="#fde68a" distance={7} />
    {products.slice(0, 5).map((product, i) => (
      <group key={product.id} position={[-2.4 + i * 1.2, 1.05, 0.35]}>
        <ProductBox product={product} onClick={() => onSelect(product.id)} />
      </group>
    ))}
    {/* Background bread wall blur hint */}
    <mesh position={[0, 2.4, -0.8]}>
      <boxGeometry args={[7, 1.2, 0.3]} />
      <meshStandardMaterial color="#fef3c7" roughness={0.9} />
    </mesh>
    </group>
  )
}