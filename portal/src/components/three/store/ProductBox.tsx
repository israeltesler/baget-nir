import { useTexture } from '@react-three/drei'
import { Component, Suspense, useMemo, type ReactNode } from 'react'
import * as THREE from 'three'
import type { Product } from '../../../types'

const W = 0.38
const H = 0.48
const D = 0.22

const DEPT_COLOR: Record<string, string> = {
  produce: '#4ade80',
  bakery: '#fbbf24',
  dairy: '#93c5fd',
  beverages: '#67e8f9',
  snacks: '#fb923c',
  household: '#c4b5fd',
}

function ProductBoxMesh({
  product,
  onClick,
}: {
  product: Product
  onClick: () => void
}) {
  const texture = useTexture(product.imageUrl, (tex) => {
    tex.colorSpace = THREE.SRGBColorSpace
  })

  return (
    <ProductBoxGeometry product={product} onClick={onClick} texture={texture} />
  )
}

function ProductBoxGeometry({
  product,
  onClick,
  texture,
}: {
  product: Product
  onClick: () => void
  texture?: THREE.Texture
}) {
  const fallback = DEPT_COLOR[product.departmentId] ?? '#94a3b8'

  return (
    <group
      onClick={(e) => {
        e.stopPropagation()
        onClick()
      }}
      onPointerOver={() => {
        document.body.style.cursor = 'pointer'
      }}
      onPointerOut={() => {
        document.body.style.cursor = 'default'
      }}
    >
      <mesh castShadow receiveShadow position={[0, H / 2, 0]}>
        <boxGeometry args={[W, H, D]} />
        <meshStandardMaterial color="#f1f5f9" roughness={0.55} metalness={0.05} />
      </mesh>
      <mesh position={[0, H / 2, D / 2 + 0.008]}>
        <planeGeometry args={[W * 0.92, H * 0.88]} />
        {texture ? (
          <meshBasicMaterial map={texture} toneMapped={false} />
        ) : (
          <meshStandardMaterial color={fallback} emissive={fallback} emissiveIntensity={0.2} />
        )}
      </mesh>
    </group>
  )
}

class TextureErrorBoundary extends Component<
  { product: Product; onClick: () => void; children: ReactNode },
  { failed: boolean }
> {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  render() {
    if (this.state.failed) {
      return <ProductBoxGeometry product={this.props.product} onClick={this.props.onClick} />
    }
    return this.props.children
  }
}

export function ProductBox({
  product,
  onClick,
  hoverScale = 1,
}: {
  product: Product
  onClick: () => void
  hoverScale?: number
}) {
  const scale = useMemo(() => hoverScale, [hoverScale])

  return (
    <group scale={scale}>
      <TextureErrorBoundary product={product} onClick={onClick}>
        <Suspense
          fallback={<ProductBoxGeometry product={product} onClick={onClick} />}
        >
          <ProductBoxMesh product={product} onClick={onClick} />
        </Suspense>
      </TextureErrorBoundary>
    </group>
  )
}