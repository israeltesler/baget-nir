import { Suspense, useMemo, type ReactNode } from 'react'
import { productsForChain } from '../../data/chainCatalog'
import { getChain } from '../../data/chains'
import type { DepartmentId, Product } from '../../types'
import { useAppStore } from '../../store/useAppStore'
import { FirstPersonWalker } from './controls/FirstPersonWalker'
import { VisualEffects } from './controls/VisualEffects'
import { BakeryDisplay } from './store/BakeryDisplay'
import { FridgeWall } from './store/FridgeWall'
import { GondolaAisle } from './store/GondolaAisle'
import { PremiumSupermarketShell } from './store/PremiumSupermarketShell'
import { ProduceDisplay } from './store/ProduceDisplay'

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
    <PremiumSupermarketShell accent={chain.color}>
      <Suspense fallback={null}>
        <DepartmentZone position={[-7.8, 0, 7]} rotation={[0, Math.PI / 2, 0]}>
          <ProduceDisplay
            products={byDept.produce ?? []}
            accent={chain.color}
            onSelect={onSelect}
          />
        </DepartmentZone>

        <DepartmentZone position={[7.8, 0, 7]} rotation={[0, -Math.PI / 2, 0]}>
          <BakeryDisplay products={byDept.bakery ?? []} onSelect={onSelect} />
        </DepartmentZone>

        <DepartmentZone position={[-7.8, 0, -5]} rotation={[0, Math.PI / 2, 0]}>
          <FridgeWall
            products={byDept.dairy ?? []}
            accent={chain.color}
            onSelect={onSelect}
          />
        </DepartmentZone>

        <DepartmentZone position={[7.8, 0, -5]} rotation={[0, -Math.PI / 2, 0]}>
          <FridgeWall
            products={byDept.beverages ?? []}
            accent="#0ea5e9"
            onSelect={onSelect}
          />
        </DepartmentZone>

        <DepartmentZone position={[-7.8, 0, -17]} rotation={[0, Math.PI / 2, 0]} scale={0.92}>
          <GondolaAisle products={byDept.snacks ?? []} onSelect={onSelect} />
        </DepartmentZone>

        <DepartmentZone position={[7.8, 0, -17]} rotation={[0, -Math.PI / 2, 0]} scale={0.92}>
          <GondolaAisle products={byDept.household ?? []} onSelect={onSelect} />
        </DepartmentZone>

        <AisleDivider z={5.5} />
        <AisleDivider z={-2.5} />
        <AisleDivider z={-14.5} />
      </Suspense>

      <FirstPersonWalker />
      <VisualEffects />
    </PremiumSupermarketShell>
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

function AisleDivider({ z }: { z: number }) {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.006, z]}>
      <planeGeometry args={[20, 0.9]} />
      <meshStandardMaterial color="#b0b8c4" roughness={0.4} />
    </mesh>
  )
}