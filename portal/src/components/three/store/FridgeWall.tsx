import { Environment } from '@react-three/drei'
import type { Product } from '../../../types'
import { ProductBox } from './ProductBox'

const SHELF_Y = [0.55, 1.35, 2.15]

export function FridgeWall({
  products,
  accent,
  onSelect,
}: {
  products: Product[]
  accent: string
  onSelect: (id: string) => void
}) {
  return (
    <group position={[0, 0, -4.2]}>
      <Environment preset="apartment" />

      {/* Case body */}
      <mesh position={[0, 1.35, 0]} castShadow receiveShadow>
        <boxGeometry args={[7.2, 2.65, 0.85]} />
        <meshStandardMaterial color="#f1f5f9" roughness={0.25} metalness={0.15} />
      </mesh>

      {/* Interior cavity — cool light */}
      <mesh position={[0, 1.35, 0.05]}>
        <boxGeometry args={[6.6, 2.35, 0.7]} />
        <meshStandardMaterial
          color="#e0f2fe"
          emissive={accent}
          emissiveIntensity={0.12}
          roughness={0.2}
        />
      </mesh>
      <pointLight position={[0, 1.8, 0.6]} intensity={1.4} color="#dbeafe" distance={6} />
      <spotLight
        position={[0, 3, 1.5]}
        angle={0.45}
        penumbra={0.7}
        intensity={0.8}
        color="#f0f9ff"
      />

      {/* Glass door */}
      <mesh position={[0, 1.35, 0.48]}>
        <boxGeometry args={[7, 2.5, 0.04]} />
        <meshPhysicalMaterial
          color="#ffffff"
          transparent
          opacity={0.22}
          roughness={0.05}
          metalness={0.1}
          transmission={0.55}
          thickness={0.2}
        />
      </mesh>

      {/* Frame accent */}
      <mesh position={[0, 1.35, 0.52]}>
        <boxGeometry args={[7.15, 2.58, 0.03]} />
        <meshStandardMaterial color={accent} emissive={accent} emissiveIntensity={0.25} />
      </mesh>

      {SHELF_Y.map((y, shelfIndex) => (
        <group key={y}>
          <mesh position={[0, y - 0.12, 0.15]}>
            <boxGeometry args={[6.5, 0.05, 0.55]} />
            <meshStandardMaterial color="#cbd5e1" metalness={0.3} roughness={0.4} />
          </mesh>
          {products.slice(shelfIndex * 4, shelfIndex * 4 + 4).map((product, i) => (
            <group key={product.id} position={[-2.35 + i * 1.55, y - 0.05, 0.22]}>
              <ProductBox product={product} onClick={() => onSelect(product.id)} />
            </group>
          ))}
        </group>
      ))}
    </group>
  )
}