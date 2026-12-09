import { ContactShadows, Text } from '@react-three/drei'
import type { ReactNode } from 'react'
import { DEPARTMENTS } from '../../../data/departments'
import { DEPARTMENT_ZONE_LABELS } from './storeLayout'

const FLOOR_W = 24
const FLOOR_D = 44

export function PremiumSupermarketShell({
  children,
  accent,
}: {
  children: ReactNode
  accent: string
}) {
  return (
    <>
      <color attach="background" args={['#b8c4d0']} />
      <fog attach="fog" args={['#d4dce6', 8, 42]} />

      <ambientLight intensity={0.45} color="#fff8f0" />
      <hemisphereLight intensity={0.55} color="#ffffff" groundColor="#8b9aab" />
      <directionalLight
        position={[8, 18, 12]}
        intensity={1.35}
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-camera-left={-14}
        shadow-camera-right={14}
        shadow-camera-top={14}
        shadow-camera-bottom={-14}
        color="#fffbeb"
      />
      <directionalLight position={[-6, 10, -8]} intensity={0.35} color="#e0f2fe" />

      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow position={[0, 0, -4]}>
        <planeGeometry args={[FLOOR_W, FLOOR_D]} />
        <meshStandardMaterial color="#dcdfe4" roughness={0.28} metalness={0.12} />
      </mesh>

      {[-3, 0, 3].map((z) =>
        [-8, 0, 8].map((x) => (
          <mesh
            key={`${x}-${z}`}
            rotation={[-Math.PI / 2, 0, 0]}
            position={[x, 0.004, z - 4]}
          >
            <planeGeometry args={[2.8, 0.5]} />
            <meshStandardMaterial color="#c5ccd4" roughness={0.35} />
          </mesh>
        )),
      )}

      <mesh position={[0, 4.2, -4]} rotation={[Math.PI / 2, 0, 0]}>
        <planeGeometry args={[FLOOR_W - 1, FLOOR_D - 1]} />
        <meshStandardMaterial color="#fafafa" emissive="#fff7ed" emissiveIntensity={0.12} />
      </mesh>

      {[-10, -3, 4, 11].map((z) =>
        [-5, 5].map((x) => (
          <group key={`${x}-${z}`} position={[x, 3.85, z - 4]}>
            <mesh>
              <boxGeometry args={[2.2, 0.05, 0.4]} />
              <meshStandardMaterial color="#ffffff" emissive="#fff7ed" emissiveIntensity={0.9} />
            </mesh>
            <pointLight intensity={0.9} distance={11} color="#fff7ed" />
          </group>
        )),
      )}

      <EntranceFacade accent={accent} />

      <mesh position={[-11.8, 2.5, -4]} receiveShadow>
        <boxGeometry args={[0.35, 5, FLOOR_D]} />
        <meshStandardMaterial color="#f1f5f9" />
      </mesh>
      <mesh position={[11.8, 2.5, -4]} receiveShadow>
        <boxGeometry args={[0.35, 5, FLOOR_D]} />
        <meshStandardMaterial color="#f1f5f9" />
      </mesh>
      <mesh position={[0, 2.5, 17.8]} receiveShadow>
        <boxGeometry args={[FLOOR_W, 5, 0.35]} />
        <meshStandardMaterial color="#f1f5f9" />
      </mesh>
      <mesh position={[0, 2.5, -25.8]} receiveShadow>
        <boxGeometry args={[FLOOR_W, 5, 0.35]} />
        <meshStandardMaterial color="#f1f5f9" />
      </mesh>

      {DEPARTMENTS.map((dep) => {
        const pos = DEPARTMENT_ZONE_LABELS[dep.id]
        return (
          <Text
            key={dep.id}
            position={[pos.x, 2.65, pos.z]}
            rotation={[0, pos.x < 0 ? Math.PI / 2 : -Math.PI / 2, 0]}
            fontSize={0.35}
            color="#1e293b"
            anchorX="center"
            anchorY="middle"
          >
            {dep.name}
          </Text>
        )
      })}

      <ContactShadows position={[0, 0.01, -4]} opacity={0.42} scale={32} blur={2.8} far={6} />

      {children}
    </>
  )
}

function EntranceFacade({ accent }: { accent: string }) {
  return (
    <group position={[0, 0, 15.5]}>
      <mesh position={[-2.1, 1.6, 0]}>
        <boxGeometry args={[0.12, 3.2, 0.08]} />
        <meshStandardMaterial color="#cbd5e1" metalness={0.6} roughness={0.25} />
      </mesh>
      <mesh position={[2.1, 1.6, 0]}>
        <boxGeometry args={[0.12, 3.2, 0.08]} />
        <meshStandardMaterial color="#cbd5e1" metalness={0.6} roughness={0.25} />
      </mesh>
      <mesh position={[0, 1.6, 0]}>
        <boxGeometry args={[4, 3.2, 0.04]} />
        <meshPhysicalMaterial
          color="#e2e8f0"
          transmission={0.65}
          thickness={0.1}
          roughness={0.05}
          metalness={0.1}
          transparent
        />
      </mesh>
      <mesh position={[0, 3.35, 0.2]}>
        <boxGeometry args={[4.8, 0.35, 0.6]} />
        <meshStandardMaterial color={accent} emissive={accent} emissiveIntensity={0.25} />
      </mesh>
    </group>
  )
}