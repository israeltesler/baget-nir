import { ContactShadows } from '@react-three/drei'
import type { ReactNode } from 'react'

export function SupermarketShell({ children }: { children: ReactNode }) {
  return (
    <>
      <color attach="background" args={['#dbe4ec']} />
      <fog attach="fog" args={['#e2e8f0', 8, 22]} />

      <ambientLight intensity={0.55} color="#fff7ed" />
      <hemisphereLight intensity={0.35} color="#ffffff" groundColor="#94a3b8" />
      <directionalLight
        position={[4, 8, 5]}
        intensity={1.1}
        castShadow
        shadow-mapSize={[1024, 1024]}
        color="#fffbeb"
      />

      {/* Tiled floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow position={[0, 0, 0]}>
        <planeGeometry args={[24, 24]} />
        <meshStandardMaterial color="#e8ecf1" roughness={0.35} metalness={0.08} />
      </mesh>
      {[-5, 0, 5].map((z) => (
        <mesh key={z} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.002, z]}>
          <planeGeometry args={[20, 0.06]} />
          <meshStandardMaterial color="#cbd5e1" />
        </mesh>
      ))}

      {/* Ceiling + lights */}
      <mesh position={[0, 3.6, -2]} rotation={[Math.PI / 2, 0, 0]}>
        <planeGeometry args={[14, 10]} />
        <meshStandardMaterial color="#f8fafc" emissive="#fef3c7" emissiveIntensity={0.15} />
      </mesh>
      {[-3, 0, 3].map((x) => (
        <group key={x} position={[x, 3.4, -1]}>
          <mesh>
            <boxGeometry args={[1.8, 0.08, 0.4]} />
            <meshStandardMaterial
              color="#ffffff"
              emissive="#fff7ed"
              emissiveIntensity={0.9}
            />
          </mesh>
          <pointLight intensity={0.9} distance={8} color="#fff7ed" />
        </group>
      ))}

      {/* Side walls */}
      <mesh position={[-6.5, 2, -2]} receiveShadow>
        <boxGeometry args={[0.2, 4, 14]} />
        <meshStandardMaterial color="#f1f5f9" />
      </mesh>
      <mesh position={[6.5, 2, -2]} receiveShadow>
        <boxGeometry args={[0.2, 4, 14]} />
        <meshStandardMaterial color="#f1f5f9" />
      </mesh>
      <mesh position={[0, 2, -8]} receiveShadow>
        <boxGeometry args={[14, 4, 0.2]} />
        <meshStandardMaterial color="#e2e8f0" />
      </mesh>

      <ContactShadows
        position={[0, 0.01, -1]}
        opacity={0.35}
        scale={16}
        blur={2.2}
        far={4}
      />

      {children}
    </>
  )
}