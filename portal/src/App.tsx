import { Suspense } from 'react'
import { CartDrawer } from './components/cart/CartDrawer'
import { ProductPanel } from './components/cart/ProductPanel'
import { SuccessScreen } from './components/checkout/SuccessScreen'
import { ChainPicker } from './components/landing/ChainPicker'
import { TopBar } from './components/layout/TopBar'
import { Shop2D } from './components/shop/Shop2D'
import { DepartmentScene } from './components/three/DepartmentScene'
import { SceneCanvas } from './components/three/SceneCanvas'
import { StoreMapScene } from './components/three/StoreMapScene'
import { DepartmentNav } from './components/ui/DepartmentNav'
import { useAppStore } from './store/useAppStore'

function App() {
  const screen = useAppStore((s) => s.screen)

  return (
    <div className="relative min-h-full bg-[#0a0f14]">
      {screen !== 'picker' && <TopBar showModeToggle={screen !== 'success'} />}

      {screen === 'picker' && <ChainPicker />}

      {(screen === 'map' || screen === 'department') && (
        <ConversationLayout screen={screen} />
      )}

      {screen === 'shop2d' && <Shop2D />}
      {screen === 'success' && <SuccessScreen />}

      <DepartmentNav />
      <CartDrawer />
      <ProductPanel />
    </div>
  )
}

function ConversationLayout({ screen }: { screen: 'map' | 'department' }) {
  const openShop2D = useAppStore((s) => s.openShop2D)

  return (
    <div className="relative h-[100dvh] w-full pt-16 pb-24">
      {screen === 'map' && (
        <>
          <SceneCanvas cameraPosition={[0, 11, 8]}>
            <Suspense fallback={null}>
              <StoreMapScene />
            </Suspense>
          </SceneCanvas>
          <OverlayHint title="מפת החנות מלמעלה" subtitle="בחרו מחלקה או השתמשו בסרגל למטה" />
        </>
      )}
      {screen === 'department' && (
        <>
          <SceneCanvas cameraPosition={[0, 2.8, 5.5]}>
            <Suspense fallback={null}>
              <DepartmentScene />
            </Suspense>
          </SceneCanvas>
          <OverlayHint title="סיור במחלקה" subtitle="לחצו על מוצר להוספה לסל" />
        </>
      )}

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

function OverlayHint({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <div className="pointer-events-none absolute start-0 end-0 top-20 z-10 px-4 text-center">
      <p className="text-sm font-semibold text-white">{title}</p>
      <p className="text-xs text-slate-400">{subtitle}</p>
    </div>
  )
}

export default App