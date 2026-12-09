import { ContactShadows } from '@react-three/drei'
import type { ReactNode } from 'react'

export function SupermarketShell({
  children,
  longAisle,
}: {
  children: ReactNode
  longAisle?: boolean
}) {
  const length = longAisle ? 28 : 14
  const centerZ = longAisle ? -3 : -2

  return (
    <>
      <color attach="background" args={['#c5d0dc']} />
      <fog attach="fog" args={['#d1dae4', 6, longAisle ? 26 : 22]} />

      <ambientLight intensity={0.58} color="#fff7ed" />
      <hemisphereLight intensity={0.42} color="#ffffff" groundColor="#94a3b8" />
      <directionalLight
        position={[4, 10, 6]}
        intensity={1.15}
        castShadow
        shadow-mapSize={[1024, 1024]}
        color="#fffbeb"
      />

      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow position={[0, 0, centerZ]}>
        <planeGeometry args={[12, length]} />
        <meshStandardMaterial color="#e8ecf1" roughness={0.32} metalness={0.1} />
      </mesh>

      {longAisle &&
        [-8, -4, 0, 4, 8].map((z) => (
          <mesh key={z} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.002, z - 2]}>
            <planeGeometry args={[5, 0.07]} />
            <meshStandardMaterial color="#cbd5e1" />
          </mesh>
        ))}

      <mesh position={[0, 3.6, centerZ]} rotation={[Math.PI / 2, 0, 0]}>
        <planeGeometry args={[11, length]} />
        <meshStandardMaterial color="#f8fafc" emissive="#fef3c7" emissiveIntensity={0.18} />
      </mesh>

      {(longAisle ? [-8, -4, 0, 4] : [-3, 0, 3]).map((x) =>
        (longAisle ? [-6, -2, 2] : [-1]).map((z) => (
          <group key={`${x}-${z}`} position={[x, 3.35, z + centerZ]}>
            <mesh>
              <boxGeometry args={[1.6, 0.07, 0.35]} />
              <meshStandardMaterial color="#ffffff" emissive="#fff7ed" emissiveIntensity={0.85} />
            </mesh>
            <pointLight intensity={0.75} distance={9} color="#fff7ed" />
          </group>
        )),
      )}

      <mesh position={[-6.2, 2, centerZ]} receiveShadow>
        <boxGeometry args={[0.2, 4, length]} />
        <meshStandardMaterial color="#f1f5f9" />
      </mesh>
      <mesh position={[6.2, 2, centerZ]} receiveShadow>
        <boxGeometry args={[0.2, 4, length]} />
        <meshStandardMaterial color="#f1f5f9" />
      </mesh>

      {/* Visual shelf rows along aisle */}
      {longAisle && [-10, -6, -2, 2].map((z) => (
        <group key={z}>
          <mesh position={[-3.8, 1.1, z]} castShadow>
            <boxGeometry args={[1.4, 2.2, 1.2]} />
            <meshStandardMaterial color="#f8fafc" roughness={0.45} />
          </mesh>
          <mesh position={[3.8, 1.1, z]} castShadow>
            <boxGeometry args={[1.4, 2.2, 1.2]} />
            <meshStandardMaterial color="#f8fafc" roughness={0.45} />
          </mesh>
        </group>
      ))}

      <ContactShadows
        position={[0, 0.01, centerZ]}
        opacity={0.38}
        scale={longAisle ? 22 : 16}
        blur={2.4}
        far={5}
      />

      {children}
    </>
  )
}