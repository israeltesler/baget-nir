import { useTexture } from '@react-three/drei'
import { useMemo } from 'react'
import * as THREE from 'three'
import type { Product } from '../../../types'

const W = 0.38
const H = 0.48
const D = 0.22

export function ProductBox({
  product,
  onClick,
  hoverScale = 1,
}: {
  product: Product
  onClick: () => void
  hoverScale?: number
}) {
  const texture = useTexture(product.imageUrl, (tex) => {
    tex.colorSpace = THREE.SRGBColorSpace
  })

  const scale = useMemo(() => hoverScale, [hoverScale])

  return (
    <group
      scale={scale}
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
        <meshBasicMaterial map={texture} toneMapped={false} />
      </mesh>
    </group>
  )
}