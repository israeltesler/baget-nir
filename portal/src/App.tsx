import { lazy, Suspense } from 'react'
import { CartDrawer } from './components/cart/CartDrawer'
import { LiveCartHud } from './components/cart/LiveCartHud'
import { ProductPanel } from './components/cart/ProductPanel'
import {
  CinematicDepartmentView,
  CinematicMapView,
  CinematicProductChip,
} from './components/cinematic/CinematicStoreView'
import { SuccessScreen } from './components/checkout/SuccessScreen'
import { ChainPicker } from './components/landing/ChainPicker'
import { TopBar } from './components/layout/TopBar'
import { DepartmentNav } from './components/ui/DepartmentNav'
import { SceneTransition } from './components/ui/SceneTransition'
import { useAppStore } from './store/useAppStore'

const Shop2D = lazy(() =>
  import('./components/shop/Shop2D').then((m) => ({ default: m.Shop2D })),
)

function App() {
  const screen = useAppStore((s) => s.screen)
  const selectedProductId = useAppStore((s) => s.selectedProductId)
  const inCinematic = screen === 'map' || screen === 'department'

  return (
    <div className="relative min-h-full bg-[#0a0f14]">
      {screen !== 'picker' && <TopBar showModeToggle={screen !== 'success'} />}

      {screen === 'picker' && <ChainPicker />}

      {inCinematic && (
        <div className="relative h-[100dvh] w-full overflow-hidden pt-14 pb-[4.75rem]">
          {screen === 'map' && <CinematicMapView />}
          {screen === 'department' && <CinematicDepartmentView />}
        </div>
      )}

      {screen === 'shop2d' && (
        <Suspense fallback={<ScreenLoader label="טוען חנות..." />}>
          <Shop2D />
        </Suspense>
      )}
      {screen === 'success' && <SuccessScreen />}

      <LiveCartHud />
      {selectedProductId && inCinematic && (
        <CinematicProductChip productId={selectedProductId} />
      )}

      <SceneTransition />
      <DepartmentNav />
      <CartDrawer />
      <ProductPanel variant={inCinematic ? 'cinematic' : 'default'} />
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