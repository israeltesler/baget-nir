import { lazy, Suspense } from 'react'
import { CartDrawer } from './components/cart/CartDrawer'
import { ProductPanel } from './components/cart/ProductPanel'
import { SuccessScreen } from './components/checkout/SuccessScreen'
import { ChainPicker } from './components/landing/ChainPicker'
import { TopBar } from './components/layout/TopBar'
import { CameraRig } from './components/three/CameraRig'
import { DepartmentScene } from './components/three/DepartmentScene'
import { SceneCanvas } from './components/three/SceneCanvas'
import { StoreMapScene } from './components/three/StoreMapScene'
import { DepartmentNav } from './components/ui/DepartmentNav'
import { SceneTransition } from './components/ui/SceneTransition'
import { MobileWalkControls } from './components/ui/MobileWalkControls'
import { PointerLook } from './components/three/controls/PointerLook'
import { useAppStore } from './store/useAppStore'

const Shop2D = lazy(() =>
  import('./components/shop/Shop2D').then((m) => ({ default: m.Shop2D })),
)

function App() {
  const screen = useAppStore((s) => s.screen)
  const in3D = screen === 'map' || screen === 'department'

  return (
    <div className="relative min-h-full bg-[#0a0f14] [&_.canvas-root]:brightness-[1.02]">
      {screen !== 'picker' && <TopBar showModeToggle={screen !== 'success'} />}

      {screen === 'picker' && <ChainPicker />}

      {in3D && <Store3DLayout screen={screen} />}

      {screen === 'shop2d' && (
        <Suspense fallback={<ScreenLoader label="טוען חנות 2D..." />}>
          <Shop2D />
        </Suspense>
      )}
      {screen === 'success' && <SuccessScreen />}

      <SceneTransition />
      <PointerLook />
      <MobileWalkControls />
      <DepartmentNav />
      <CartDrawer />
      <ProductPanel />
    </div>
  )
}

function Store3DLayout({ screen }: { screen: 'map' | 'department' }) {
  const openShop2D = useAppStore((s) => s.openShop2D)
  const isDept = screen === 'department'

  return (
    <div className="relative h-[100dvh] w-full pt-16 pb-24">
      <SceneCanvas>
        {screen === 'map' && <CameraRig mode="map" />}
        <Suspense
          fallback={
            <mesh visible={false}>
              <boxGeometry args={[0.1, 0.1, 0.1]} />
            </mesh>
          }
        >
          {screen === 'map' && <StoreMapScene />}
          {screen === 'department' && <DepartmentScene />}
        </Suspense>
      </SceneCanvas>

      <OverlayHint
        title={screen === 'map' ? 'מפת החנות מלמעלה' : 'סיור במחלקה'}
        subtitle={
          screen === 'map'
            ? 'בחרו מחלקה או בשורת המחלקות למטה'
            : 'WASD / ג׳ויסטיק לטיול · גרירה להסתכלות · לחיצה על מוצר'
        }
        light={isDept}
      />

      <button
        type="button"
        onClick={openShop2D}
        className="glass fixed start-4 top-20 z-20 rounded-full px-4 py-2 text-xs font-semibold text-white sm:hidden"
      >
        מצב 2D
      </button>
    </div>
  )
}

function OverlayHint({
  title,
  subtitle,
  light,
}: {
  title: string
  subtitle: string
  light?: boolean
}) {
  return (
    <div className="pointer-events-none absolute start-0 end-0 top-20 z-10 px-4 text-center">
      <div
        className={`mx-auto inline-block max-w-md rounded-2xl px-4 py-2 ${
          light ? 'bg-white/85 text-slate-800 shadow-md' : 'bg-black/50 text-white'
        }`}
      >
        <p className="text-sm font-semibold">{title}</p>
        <p className={`text-xs ${light ? 'text-slate-600' : 'text-slate-400'}`}>{subtitle}</p>
      </div>
    </div>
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