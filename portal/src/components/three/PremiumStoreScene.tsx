import { Suspense, useMemo, type ReactNode } from 'react'
import { Text } from '@react-three/drei'
import { DEPARTMENTS } from '../../data/departments'
import { productsForChain } from '../../data/chainCatalog'
import { getChain } from '../../data/chains'
import type { DepartmentId, Product } from '../../types'
import { useAppStore } from '../../store/useAppStore'
import { FirstPersonWalker } from './controls/FirstPersonWalker'
import { VisualEffects } from './controls/VisualEffects'
import { BakeryDisplay } from './store/BakeryDisplay'
import { FridgeWall } from './store/FridgeWall'
import { GondolaAisle } from './store/GondolaAisle'
import { ProduceDisplay } from './store/ProduceDisplay'
import { SupermarketOperationsEnvironment } from './store/SupermarketOperationsEnvironment'
import { DEPARTMENT_ZONE_LABELS } from './store/storeLayout'
import { TemplateStoreLighting } from './store/TemplateStoreLighting'

export function PremiumStoreScene() {
  const chainId = useAppStore((s) => s.chainId)
  const openProduct = useAppStore((s) => s.openProduct)
  const chain = getChain(chainId)
  const catalog = useMemo(() => productsForChain(chainId), [chainId])

  const byDept = useMemo(() => {
    const map = {} as Record<DepartmentId, Product[]>
    for (const p of catalog) {
      ;(map[p.departmentId] ??= []).push(p)
    }
    return map
  }, [catalog])

  const onSelect = (id: string) => openProduct(id)

  return (
    <TemplateStoreLighting>
      <Suspense fallback={null}>
        <SupermarketOperationsEnvironment />
      </Suspense>

      <Suspense fallback={null}>
        <DepartmentZone position={[-4.3, 0, 3.1]} rotation={[0, Math.PI / 2, 0]} scale={0.55}>
          <ProduceDisplay
            products={byDept.produce ?? []}
            accent={chain.color}
            onSelect={onSelect}
          />
        </DepartmentZone>

        <DepartmentZone position={[4.3, 0, 3.1]} rotation={[0, -Math.PI / 2, 0]} scale={0.55}>
          <BakeryDisplay products={byDept.bakery ?? []} onSelect={onSelect} />
        </DepartmentZone>

        <DepartmentZone position={[-4.3, 0, 0.4]} rotation={[0, Math.PI / 2, 0]} scale={0.52}>
          <FridgeWall
            products={byDept.dairy ?? []}
            accent={chain.color}
            onSelect={onSelect}
          />
        </DepartmentZone>

        <DepartmentZone position={[4.3, 0, 0.4]} rotation={[0, -Math.PI / 2, 0]} scale={0.52}>
          <FridgeWall
            products={byDept.beverages ?? []}
            accent="#0ea5e9"
            onSelect={onSelect}
          />
        </DepartmentZone>

        <DepartmentZone position={[-4.3, 0, -2.9]} rotation={[0, Math.PI / 2, 0]} scale={0.5}>
          <GondolaAisle products={byDept.snacks ?? []} onSelect={onSelect} />
        </DepartmentZone>

        <DepartmentZone position={[4.3, 0, -2.9]} rotation={[0, -Math.PI / 2, 0]} scale={0.5}>
          <GondolaAisle products={byDept.household ?? []} onSelect={onSelect} />
        </DepartmentZone>

        {DEPARTMENTS.map((dep) => {
          const pos = DEPARTMENT_ZONE_LABELS[dep.id]
          return (
            <Text
              key={dep.id}
              position={[pos.x, 2.35, pos.z]}
              fontSize={0.28}
              color="#1e293b"
              anchorX="center"
              anchorY="middle"
              outlineWidth={0.02}
              outlineColor="#ffffff"
            >
              {dep.name}
            </Text>
          )
        })}
      </Suspense>

      <FirstPersonWalker />
      <VisualEffects />
    </TemplateStoreLighting>
  )
}

function DepartmentZone({
  position,
  rotation,
  scale = 1,
  children,
}: {
  position: [number, number, number]
  rotation: [number, number, number]
  scale?: number
  children: ReactNode
}) {
  return (
    <group position={position} rotation={rotation} scale={scale}>
      {children}
    </group>
  )
}