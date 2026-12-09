import { ContactShadows } from '@react-three/drei'
import type { ReactNode } from 'react'

/** Lighting rig for imported GLB stores (no procedural shell). */
export function TemplateStoreLighting({ children }: { children: ReactNode }) {
  return (
    <>
      <color attach="background" args={['#c8d0dc']} />
      <fog attach="fog" args={['#d8e0ea', 6, 28]} />

      <ambientLight intensity={0.85} color="#fff8f0" />
      <hemisphereLight intensity={0.65} color="#ffffff" groundColor="#94a3b8" />
      <directionalLight
        position={[6, 14, 8]}
        intensity={1.65}
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-camera-left={-12}
        shadow-camera-right={12}
        shadow-camera-top={12}
        shadow-camera-bottom={-12}
        color="#fffbeb"
      />
      <directionalLight position={[-5, 8, -6]} intensity={0.3} color="#e0f2fe" />

      {children}

      <ContactShadows
        position={[0, 0.01, 0]}
        opacity={0.35}
        scale={24}
        blur={2.5}
        far={8}
      />
    </>
  )
}