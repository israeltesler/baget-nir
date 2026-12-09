import { Bloom, EffectComposer, Vignette } from '@react-three/postprocessing'

export function VisualEffects() {
  return (
    <EffectComposer multisampling={0}>
      <Bloom intensity={0.42} luminanceThreshold={0.78} luminanceSmoothing={0.35} />
      <Vignette eskil={false} offset={0.1} darkness={0.38} />
    </EffectComposer>
  )
}