import { Environment, Html, OrbitControls } from '@react-three/drei'
import { useMemo } from 'react'
import * as THREE from 'three'
import { DEPARTMENTS } from '../../data/departments'
import { getChain } from '../../data/chains'
import { useAppStore } from '../../store/useAppStore'
import type { DepartmentId } from '../../types'

const ZONE_W = 2.6
const ZONE_D = 2
const GAP = 0.45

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
      <color attach="background" args={['#cfd8e3']} />
      <fog attach="fog" args={['#dbe4ec', 14, 32]} />
      <Environment preset="apartment" />
      <ambientLight intensity={0.65} color="#fff7ed" />
      <directionalLight position={[6, 12, 8]} intensity={1} castShadow color="#fffbeb" />

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, 0]} receiveShadow>
        <planeGeometry args={[18, 14]} />
        <meshStandardMaterial color="#e8ecf1" roughness={0.4} />
      </mesh>

      {zones.map((zone) => (
        <MiniDepartmentZone
          key={zone.id}
          name={zone.name}
          icon={zone.icon}
          deptId={zone.id}
          position={zone.position}
          color={chain.color}
          onClick={() => enterDepartment(zone.id as DepartmentId)}
        />
      ))}

      <OrbitControls
        enablePan={false}
        minPolarAngle={0.25}
        maxPolarAngle={Math.PI / 2.15}
        minDistance={9}
        maxDistance={17}
        target={[0, 0, 0]}
      />
    </>
  )
}

function MiniDepartmentZone({
  position,
  name,
  icon,
  deptId,
  color,
  onClick,
}: {
  position: [number, number, number]
  name: string
  icon: string
  deptId: string
  color: string
  onClick: () => void
}) {
  const isFridge = deptId === 'dairy' || deptId === 'beverages'
  const isBakery = deptId === 'bakery'
  const isProduce = deptId === 'produce'

  return (
    <group position={position}>
      <mesh
        position={[0, 0.02, 0]}
        rotation={[-Math.PI / 2, 0, 0]}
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
        <planeGeometry args={[ZONE_W, ZONE_D]} />
        <meshStandardMaterial
          color={isProduce ? '#bbf7d0' : isBakery ? '#fde68a' : '#f1f5f9'}
          roughness={0.5}
        />
      </mesh>

      {/* Mini fixtures */}
      <mesh position={[0, 0.35, 0]} castShadow>
        <boxGeometry args={[ZONE_W * 0.85, 0.55, ZONE_D * 0.55]} />
        <meshStandardMaterial
          color={isFridge ? '#e0f2fe' : isBakery ? '#d4a574' : '#cbd5e1'}
          emissive={isFridge ? color : '#000000'}
          emissiveIntensity={isFridge ? 0.15 : 0}
          metalness={isFridge ? 0.35 : 0.1}
        />
      </mesh>

      <mesh position={[0, 0.72, 0]}>
        <boxGeometry args={[ZONE_W * 0.7, 0.06, ZONE_D * 0.4]} />
        <meshStandardMaterial color="#94a3b8" />
      </mesh>

      <Html center position={[0, 1.15, 0]} distanceFactor={8} style={{ pointerEvents: 'none' }}>
        <div
          className="rounded-xl border border-white/40 bg-white/90 px-3 py-2 text-center shadow-lg"
          style={{ color: '#0f172a' }}
        >
          <div className="text-lg">{icon}</div>
          <div className="whitespace-nowrap text-xs font-bold">{name}</div>
          <div className="mt-0.5 text-[10px] font-medium" style={{ color }}>
            כניסה למחלקה
          </div>
        </div>
      </Html>

      <mesh position={[0, 0.08, 0]}>
        <ringGeometry args={[ZONE_W * 0.35, ZONE_W * 0.38, 32]} />
        <meshBasicMaterial color={color} transparent opacity={0.35} side={THREE.DoubleSide} />
      </mesh>
    </group>
  )
}