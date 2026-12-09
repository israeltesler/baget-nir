import { lazy, Suspense } from 'react'
import { CartDrawer } from './components/cart/CartDrawer'
import { LiveCartHud } from './components/cart/LiveCartHud'
import { ProductPanel } from './components/cart/ProductPanel'
import { SuccessScreen } from './components/checkout/SuccessScreen'
import { ChainPicker } from './components/landing/ChainPicker'
import { TopBar } from './components/layout/TopBar'
import { PointerLook } from './components/three/controls/PointerLook'
import { PremiumStoreScene } from './components/three/PremiumStoreScene'
import { SceneCanvas } from './components/three/SceneCanvas'
import { SpaceryScanDemo } from './components/scan/SpaceryScanDemo'
import { DepartmentNav } from './components/ui/DepartmentNav'
import { MobileWalkControls } from './components/ui/MobileWalkControls'
import { SceneTransition } from './components/ui/SceneTransition'
import { EYE_HEIGHT } from './store/usePlayerStore'
import { useAppStore } from './store/useAppStore'

const Shop2D = lazy(() =>
  import('./components/shop/Shop2D').then((m) => ({ default: m.Shop2D })),
)

function App() {
  const screen = useAppStore((s) => s.screen)
  const inStore3D = screen === 'map' || screen === 'department'

  return (
    <div className="relative min-h-full bg-[#0a0f14]">
      {screen !== 'picker' && <TopBar showModeToggle={screen !== 'success'} />}

      {screen === 'picker' && <ChainPicker />}

      {inStore3D && (
        <div className="relative h-[100dvh] w-full overflow-hidden pt-14 pb-[4.75rem]">
          <SceneCanvas cameraPosition={[0, EYE_HEIGHT, -1.2]} fov={72}>
            <Suspense
              fallback={
                <mesh visible={false}>
                  <boxGeometry args={[0.1, 0.1, 0.1]} />
                </mesh>
              }
            >
              <PremiumStoreScene />
            </Suspense>
          </SceneCanvas>
          <StoreHint screen={screen} />
        </div>
      )}

      {screen === 'shop2d' && (
        <Suspense fallback={<ScreenLoader label="טוען חנות..." />}>
          <Shop2D />
        </Suspense>
      )}

      {screen === 'scanDemo' && <SpaceryScanDemo />}
      {screen === 'success' && <SuccessScreen />}

      <LiveCartHud />
      <SceneTransition />
      {inStore3D && (
        <>
          <PointerLook />
          <MobileWalkControls />
        </>
      )}
      <DepartmentNav />
      <CartDrawer />
      <ProductPanel />
    </div>
  )
}

function StoreHint({ screen }: { screen: 'map' | 'department' }) {
  return (
    <p className="pointer-events-none absolute start-0 end-0 top-[4.25rem] z-10 px-4 text-center text-xs font-medium text-white/90 drop-shadow-md sm:text-sm">
      {screen === 'map'
        ? 'התקדמו בתוך החנות · WASD או ג׳ויסטיק · בחרו מחלקה למטה לקפיצה מהירה'
        : 'טיילו במחלקה ובמסדרונות · לחצו על מוצר במדף'}
    </p>
  )
}

function ScreenLoader({ label }: { label: string }) {
  return (
    <div className="flex min-h-[50vh] items-center justify-center pt-24 text-sm text-slate-400">
      {label}
    </div>
  )
}

export default App