import { Canvas } from '@react-three/fiber'
import type { ReactNode } from 'react'

interface SceneCanvasProps {
  children: ReactNode
  cameraPosition?: [number, number, number]
  fov?: number
}

export function SceneCanvas({
  children,
  cameraPosition = [0, 11, 8],
  fov = 45,
}: SceneCanvasProps) {
  return (
    <div className="canvas-root absolute inset-0">
      <Canvas
        shadows
        camera={{ position: cameraPosition, fov, near: 0.1, far: 100 }}
        gl={{ antialias: true, alpha: false }}
        dpr={[1, 2]}
      >
        {children}
      </Canvas>
    </div>
  )
}