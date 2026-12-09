import { useFrame, useThree } from '@react-three/fiber'
import { useMemo, useRef } from 'react'
import * as THREE from 'three'

export type CameraMode = 'map' | 'department'

const MAP_POS = new THREE.Vector3(0, 11, 8)
const MAP_LOOK = new THREE.Vector3(0, 0, 0)
/** Eye-level aisle POV like reference video */
const DEPT_POS = new THREE.Vector3(0, 1.62, 2.85)
const DEPT_LOOK = new THREE.Vector3(0, 1.38, -3.8)

export function CameraRig({ mode }: { mode: CameraMode }) {
  const { camera } = useThree()
  const targetPos = useMemo(
    () => (mode === 'map' ? MAP_POS.clone() : DEPT_POS.clone()),
    [mode],
  )
  const targetLook = useMemo(
    () => (mode === 'map' ? MAP_LOOK.clone() : DEPT_LOOK.clone()),
    [mode],
  )
  const lookCur = useRef(new THREE.Vector3())
  const initialized = useRef(false)

  useFrame((_, delta) => {
    const t = 1 - Math.pow(0.08, delta * 60)
    if (!initialized.current) {
      camera.position.copy(targetPos)
      lookCur.current.copy(targetLook)
      camera.lookAt(targetLook)
      initialized.current = true
      return
    }
    camera.position.lerp(targetPos, t)
    lookCur.current.lerp(targetLook, t)
    camera.lookAt(lookCur.current)
  })

  return null
}