import { Environment, Html, OrbitControls, useTexture } from '@react-three/drei'
import { Suspense, useMemo } from 'react'
import * as THREE from 'three'
import { productsForChain } from '../../data/chainCatalog'
import { getDepartment } from '../../data/departments'
import { getChain } from '../../data/chains'
import { useAppStore } from '../../store/useAppStore'
import type { Product } from '../../types'
import { formatILS } from '../../hooks/useProductPrice'
import { CHAIN_PRICE_FACTOR } from '../../data/chains'

export function DepartmentScene() {
  const departmentId = useAppStore((s) => s.departmentId)
  const chainId = useAppStore((s) => s.chainId)
  const dep = departmentId ? getDepartment(departmentId) : undefined
  const chain = getChain(chainId)
  const catalog = productsForChain(chainId)
  const products = departmentId
    ? catalog.filter((p) => p.departmentId === departmentId)
    : []
  const factor = CHAIN_PRICE_FACTOR[chainId] ?? 1

  const layout = useMemo(() => {
    return products.map((p, i) => {
      const row = Math.floor(i / 3)
      const col = i % 3
      return {
        product: p,
        position: [-2.2 + col * 2.2, 1.35 + row * 0.05, -0.8 + row * 1.6] as [
          number,
          number,
          number,
        ],
        shelfY: 0.9 + row * 1.55,
      }
    })
  }, [products])

  if (!dep) return null

  const isDairy = departmentId === 'dairy' || departmentId === 'beverages'

  return (
    <>
      <color attach="background" args={['#0c1218']} />
      <fog attach="fog" args={['#0c1218', 6, 16]} />
      <ambientLight intensity={0.25} />
      <spotLight position={[0, 5, 2]} angle={0.5} penumbra={0.8} intensity={2} castShadow />
      <spotLight position={[-3, 4, -2]} angle={0.6} intensity={0.8} color={chain.color} />
      <pointLight position={[2, 2, 1]} intensity={0.5} color="#fef3c7" />

      <Environment preset="warehouse" />

      {/* Floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[14, 10]} />
        <meshStandardMaterial color="#1e293b" roughness={0.9} />
      </mesh>

      {/* Back wall */}
      <mesh position={[0, 2.5, -3.2]} receiveShadow>
        <boxGeometry args={[12, 5, 0.2]} />
        <meshStandardMaterial color="#0f172a" />
      </mesh>

      {/* Shelving units */}
      {[0, 1].map((row) => (
        <group key={row} position={[0, 0, row * 1.6 - 0.3]}>
          <ShelfUnit accent={chain.color} fridge={isDairy && row === 0} />
        </group>
      ))}

      <Suspense fallback={null}>
        {layout.map(({ product, position, shelfY }) => (
          <ProductPlane
            key={product.id}
            product={product}
            position={position}
            shelfY={shelfY}
            price={Math.round(product.basePrice * factor * 100) / 100}
            accent={chain.color}
          />
        ))}
      </Suspense>

      <Html position={[0, 3.2, -2.8]} center distanceFactor={6}>
        <div className="glass rounded-2xl px-4 py-2 text-center">
          <span className="me-2">{dep.icon}</span>
          <span className="font-bold text-white">{dep.name}</span>
        </div>
      </Html>

      <OrbitControls
        enablePan={false}
        minPolarAngle={0.4}
        maxPolarAngle={Math.PI / 2.1}
        minDistance={4}
        maxDistance={9}
        target={[0, 1.2, 0]}
      />
    </>
  )
}

function ShelfUnit({ accent, fridge }: { accent: string; fridge?: boolean }) {
  return (
    <group>
      <mesh position={[0, 1, -2.5]} castShadow receiveShadow>
        <boxGeometry args={[8, 2, 0.5]} />
        <meshStandardMaterial
          color={fridge ? '#e0f2fe' : '#475569'}
          metalness={fridge ? 0.6 : 0.2}
          roughness={fridge ? 0.2 : 0.7}
          emissive={fridge ? accent : '#000000'}
          emissiveIntensity={fridge ? 0.08 : 0}
        />
      </mesh>
      {[0.4, 1, 1.6].map((y) => (
        <mesh key={y} position={[0, y, -2.5]}>
          <boxGeometry args={[7.6, 0.06, 0.45]} />
          <meshStandardMaterial color="#64748b" />
        </mesh>
      ))}
      <mesh position={[0, 1, -2.72]}>
        <boxGeometry args={[8.2, 2.1, 0.08]} />
        <meshStandardMaterial color={accent} emissive={accent} emissiveIntensity={0.2} />
      </mesh>
    </group>
  )
}

function ProductPlane({
  product,
  position,
  shelfY,
  price,
  accent,
}: {
  product: Product
  position: [number, number, number]
  shelfY: number
  price: number
  accent: string
}) {
  const texture = useTexture(product.imageUrl, (tex) => {
    tex.colorSpace = THREE.SRGBColorSpace
  })
  const openProduct = useAppStore((s) => s.openProduct)

  return (
    <group position={[position[0], shelfY, position[2] + 0.35]}>
      <mesh
        onClick={(e) => {
          e.stopPropagation()
          openProduct(product.id)
        }}
        onPointerOver={() => {
          document.body.style.cursor = 'pointer'
        }}
        onPointerOut={() => {
          document.body.style.cursor = 'default'
        }}
      >
        <planeGeometry args={[0.55, 0.55]} />
        <meshBasicMaterial map={texture} transparent side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[0, -0.42, 0]}>
        <planeGeometry args={[0.7, 0.18]} />
        <meshBasicMaterial color="#0a0f14" transparent opacity={0.75} />
      </mesh>
      <Html
        position={[0, -0.42, 0.01]}
        center
        distanceFactor={4}
        style={{ pointerEvents: 'none' }}
      >
        <span className="text-[8px] font-bold" style={{ color: accent }}>
          {formatILS(price)}
        </span>
      </Html>
    </group>
  )
}