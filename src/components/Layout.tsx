import { Outlet, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import { Navbar } from './Navbar'
import { Footer } from './Footer'
import { CustomCursor } from './CustomCursor'
import { BackgroundEffects } from './BackgroundEffects'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    // Instant jump on route change so the transition feels clean.
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior })
  }, [pathname])
  return null
}

export function Layout() {
  const location = useLocation()
  const isHome = location.pathname === '/'

  return (
    <div className="app-root" style={{ position: 'relative', minHeight: '100vh', background: 'var(--bg)' }}>
      <ScrollToTop />
      <CustomCursor />
      <BackgroundEffects />
      <div className="grain-overlay" aria-hidden="true" />
      <Navbar />
      <main style={{ position: 'relative', zIndex: 2 }}>
        <Outlet />
      </main>
      {!isHome && <Footer />}
    </div>
  )
}
