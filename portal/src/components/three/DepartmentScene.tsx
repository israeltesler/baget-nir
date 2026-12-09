import { Html, OrbitControls } from '@react-three/drei'
import { Suspense } from 'react'
import { productsForChain } from '../../data/chainCatalog'
import { getDepartment } from '../../data/departments'
import { getChain } from '../../data/chains'
import { useAppStore } from '../../store/useAppStore'
import type { DepartmentId } from '../../types'
import { BakeryDisplay } from './store/BakeryDisplay'
import { FridgeWall } from './store/FridgeWall'
import { GondolaAisle } from './store/GondolaAisle'
import { ProduceDisplay } from './store/ProduceDisplay'
import { SupermarketShell } from './store/SupermarketShell'

export function DepartmentScene() {
  const departmentId = useAppStore((s) => s.departmentId)
  const chainId = useAppStore((s) => s.chainId)
  const openProduct = useAppStore((s) => s.openProduct)
  const dep = departmentId ? getDepartment(departmentId) : undefined
  const chain = getChain(chainId)
  const catalog = productsForChain(chainId)
  const products = departmentId
    ? catalog.filter((p) => p.departmentId === departmentId)
    : []

  if (!dep || !departmentId) return null

  const onSelect = (id: string) => openProduct(id)

  const fixture = fixtureForDepartment(departmentId, products, chain.color, onSelect)

  return (
    <SupermarketShell>
      <Suspense fallback={null}>{fixture}</Suspense>

      {/* Depth: blurred-back dairy cases like reference */}
      <mesh position={[4, 1.1, -7.5]}>
        <boxGeometry args={[3, 2.2, 0.8]} />
        <meshStandardMaterial color="#e2e8f0" roughness={1} />
      </mesh>
      <mesh position={[-3.5, 1, -8]}>
        <boxGeometry args={[2.5, 1.8, 0.6]} />
        <meshStandardMaterial color="#f1f5f9" roughness={1} />
      </mesh>

      <Html position={[0, 2.85, -2]} center distanceFactor={7}>
        <p className="max-w-xs text-center text-sm font-medium text-slate-700 drop-shadow-sm">
          מסתובבים בין המחלקות — בדיוק כמו בסופר אמיתי
        </p>
      </Html>

      <OrbitControls
        enablePan={false}
        minPolarAngle={1.42}
        maxPolarAngle={1.62}
        minAzimuthAngle={-0.45}
        maxAzimuthAngle={0.45}
        minDistance={2.4}
        maxDistance={4.2}
        target={[0, 1.35, -3.8]}
      />
    </SupermarketShell>
  )
}

function fixtureForDepartment(
  id: DepartmentId,
  products: ReturnType<typeof productsForChain>,
  accent: string,
  onSelect: (productId: string) => void,
) {
  switch (id) {
    case 'produce':
      return (
        <ProduceDisplay products={products} accent={accent} onSelect={onSelect} />
      )
    case 'bakery':
      return <BakeryDisplay products={products} onSelect={onSelect} />
    case 'dairy':
    case 'beverages':
      return <FridgeWall products={products} accent={accent} onSelect={onSelect} />
    default:
      return <GondolaAisle products={products} onSelect={onSelect} />
  }
}