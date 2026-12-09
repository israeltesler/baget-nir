import { Center, useGLTF } from '@react-three/drei'
import { useLayoutEffect, useMemo, useRef } from 'react'
import * as THREE from 'three'

/** CC0 starter scene — https://3dassets.dev/packs/supermarket-operations */
export const SUPERMARKET_OPERATIONS_GLB = '/models/supermarket-operations-starter.glb'

/** Real-world metres after scale (asset bbox ~5×3.8 m). */
export const SUPERMARKET_TEMPLATE_SCALE = 3

export function SupermarketOperationsEnvironment() {
  const group = useRef<THREE.Group>(null)
  const { scene } = useGLTF(SUPERMARKET_OPERATIONS_GLB)
  const clone = useMemo(() => {
    const root = scene.clone(true)
    root.traverse((obj) => {
      if (obj instanceof THREE.Mesh) {
        obj.castShadow = true
        obj.receiveShadow = true
        obj.frustumCulled = false
      }
    })
    return root
  }, [scene])

  useLayoutEffect(() => {
    if (!group.current) return
    group.current.updateMatrixWorld(true)
    const box = new THREE.Box3().setFromObject(group.current)
    const size = new THREE.Vector3()
    box.getSize(size)
    // Keep walkable layout in sync if the asset bounds drift.
    if (import.meta.env.DEV && size.length() > 0.01) {
      console.info('[store] GLB bounds (m)', size.x.toFixed(2), size.y.toFixed(2), size.z.toFixed(2))
    }
  }, [clone])

  return (
    <Center disableY>
      <group ref={group} scale={SUPERMARKET_TEMPLATE_SCALE}>
        <primitive object={clone} />
      </group>
    </Center>
  )
}

useGLTF.preload(SUPERMARKET_OPERATIONS_GLB)