import { useGLTF } from '@react-three/drei'
import { useMemo } from 'react'
import * as THREE from 'three'

/** CC0 starter scene — https://3dassets.dev/packs/supermarket-operations */
export const SUPERMARKET_OPERATIONS_GLB = '/models/supermarket-operations-starter.glb'

/** Real-world metres after scale (asset bbox ~5×3.8 m). */
export const SUPERMARKET_TEMPLATE_SCALE = 3

export function SupermarketOperationsEnvironment() {
  const { scene } = useGLTF(SUPERMARKET_OPERATIONS_GLB)
  const clone = useMemo(() => {
    const root = scene.clone(true)
    root.traverse((obj) => {
      if (obj instanceof THREE.Mesh) {
        obj.castShadow = true
        obj.receiveShadow = true
      }
    })
    return root
  }, [scene])

  return (
    <group scale={SUPERMARKET_TEMPLATE_SCALE}>
      <primitive object={clone} />
    </group>
  )
}

useGLTF.preload(SUPERMARKET_OPERATIONS_GLB)