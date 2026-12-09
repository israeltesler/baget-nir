import { Bloom, EffectComposer, Vignette } from '@react-three/postprocessing'

export function VisualEffects({ enabled = true }: { enabled?: boolean }) {
  if (!enabled) return null
  return (
    <EffectComposer multisampling={0} enableNormalPass>
      <Bloom intensity={0.28} luminanceThreshold={0.92} luminanceSmoothing={0.25} />
      <Vignette eskil={false} offset={0.1} darkness={0.28} />
    </EffectComposer>
  )
}