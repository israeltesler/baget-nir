import { Html, OrbitControls } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import { useMemo, useRef } from 'react'
import * as THREE from 'three'
import { DEPARTMENTS } from '../../data/departments'
import { getChain } from '../../data/chains'
import { useAppStore } from '../../store/useAppStore'
import type { DepartmentId } from '../../types'

const ZONE_W = 2.8
const ZONE_D = 2.2
const GAP = 0.35

export function StoreMapScene() {
  const chainId = useAppStore((s) => s.chainId)
  const enterDepartment = useAppStore((s) => s.enterDepartment)
  const chain = getChain(chainId)

  const zones = useMemo(() => {
    return DEPARTMENTS.map((dep) => {
      const x = (dep.mapCol - 1) * (ZONE_W + GAP)
      const z = (dep.mapRow - 0.5) * (ZONE_D + GAP)
      return { ...dep, position: [x, 0, z] as [number, number, number] }
    })
  }, [])

  return (
    <>
      <color attach="background" args={['#0a0f14']} />
      <fog attach="fog" args={['#0a0f14', 12, 28]} />
      <ambientLight intensity={0.35} />
      <directionalLight position={[8, 14, 6]} intensity={1.2} castShadow />
      <directionalLight position={[-6, 10, -4]} intensity={0.4} color="#a5f3fc" />

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, 0]} receiveShadow>
        <planeGeometry args={[16, 12]} />
        <meshStandardMaterial color="#1a2332" roughness={0.85} metalness={0.1} />
      </mesh>

      {/* Aisle markings */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 0]}>
        <planeGeometry args={[14, 0.08]} />
        <meshBasicMaterial color="#334155" />
      </mesh>

      {zones.map((zone) => (
        <MapZone
          key={zone.id}
          name={zone.name}
          icon={zone.icon}
          position={zone.position}
          color={chain.color}
          onClick={() => enterDepartment(zone.id as DepartmentId)}
        />
      ))}

      <BirdEyeHint />

      <OrbitControls
        enablePan={false}
        minPolarAngle={0.2}
        maxPolarAngle={Math.PI / 2.2}
        minDistance={10}
        maxDistance={18}
        target={[0, 0, 0]}
      />
    </>
  )
}

function MapZone({
  position,
  name,
  icon,
  color,
  onClick,
}: {
  position: [number, number, number]
  name: string
  icon: string
  color: string
  onClick: () => void
}) {
  const meshRef = useRef<THREE.Mesh>(null)
  const [x] = position

  useFrame((state) => {
    if (!meshRef.current) return
    meshRef.current.position.y = 0.12 + Math.sin(state.clock.elapsedTime * 1.5 + x) * 0.02
  })

  return (
    <group position={position}>
      <mesh
        ref={meshRef}
        position={[0, 0.12, 0]}
        castShadow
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
        <boxGeometry args={[ZONE_W, 0.24, ZONE_D]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={0.15}
          roughness={0.4}
          metalness={0.3}
        />
      </mesh>
      {/* Shelving hint stripes */}
      <mesh position={[0, 0.28, 0]}>
        <boxGeometry args={[ZONE_W * 0.85, 0.08, ZONE_D * 0.7]} />
        <meshStandardMaterial color="#94a3b8" roughness={0.6} />
      </mesh>
      <Html
        center
        position={[0, 1.1, 0]}
        distanceFactor={8}
        style={{ pointerEvents: 'none' }}
      >
        <div className="glass rounded-xl px-3 py-2 text-center shadow-lg">
          <div className="text-lg">{icon}</div>
          <div className="whitespace-nowrap text-xs font-bold text-white">{name}</div>
        </div>
      </Html>
    </group>
  )
}

function BirdEyeHint() {
  return (
    <Html position={[0, 0.05, -5.5]} center transform sprite>
      <p className="rounded-full bg-black/50 px-3 py-1 text-[10px] text-slate-300">
        לחצו על מחלקה לכניסה
      </p>
    </Html>
  )
}