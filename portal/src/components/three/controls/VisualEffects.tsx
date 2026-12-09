import { Bloom, EffectComposer, Vignette } from '@react-three/postprocessing'

export function VisualEffects() {
  return (
    <EffectComposer multisampling={0}>
      <Bloom intensity={0.35} luminanceThreshold={0.82} luminanceSmoothing={0.4} />
      <Vignette eskil={false} offset={0.12} darkness={0.45} />
    </EffectComposer>
  )
}