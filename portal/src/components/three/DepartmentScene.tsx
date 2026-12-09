import { Suspense } from 'react'
import { productsForChain } from '../../data/chainCatalog'
import { getDepartment } from '../../data/departments'
import { getChain } from '../../data/chains'
import { useAppStore } from '../../store/useAppStore'
import { FirstPersonWalker } from './controls/FirstPersonWalker'
import { VisualEffects } from './controls/VisualEffects'
import { SupermarketShell } from './store/SupermarketShell'
import { WalkableAisleWorld } from './store/WalkableAisleWorld'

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

  return (
    <SupermarketShell longAisle>
      <Suspense fallback={null}>
        <WalkableAisleWorld
          departmentId={departmentId}
          products={products}
          accent={chain.color}
          onSelect={(id) => openProduct(id)}
        />
      </Suspense>
      <FirstPersonWalker />
      <VisualEffects />
    </SupermarketShell>
  )
}