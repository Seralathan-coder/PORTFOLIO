import { useEffect, useState, type MouseEvent } from 'react'
import { Link, useLocation } from 'react-router-dom'

const NAV_ITEMS = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'exp', label: 'Experience' },
  { id: 'work', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
] as const

type NavId = (typeof NAV_ITEMS)[number]['id'] | ''

export function Navbar({ visible = true }: { visible?: boolean }) {
  const { pathname, hash } = useLocation()
  const isHome = pathname === '/'
  const prefix = isHome ? '' : '/'
  const [activeId, setActiveId] = useState<NavId>('')

  useEffect(() => {
    if (!isHome) {
      return
    }

    let raf = 0

    const computeActive = () => {
      raf = 0
      const scrollY = window.scrollY
      const vh = window.innerHeight
      const docHeight = document.documentElement.scrollHeight

      if (scrollY + vh >= docHeight - 28) {
        setActiveId('contact')
        return
      }

      const triggerY = Math.min(vh * 0.36, 280)
      let current: NavId = ''

      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id)
        if (!el) continue
        const top = el.getBoundingClientRect().top
        if (top <= triggerY) {
          current = item.id
        } else {
          break
        }
      }

      setActiveId(current)
    }

    const scheduleCompute = () => {
      if (raf) return
      raf = requestAnimationFrame(computeActive)
    }

    // Sync immediately on mount / hash change and on scroll / resize
    computeActive()
    const settleTimer = window.setTimeout(computeActive, 180)
    window.addEventListener('scroll', scheduleCompute, { passive: true })
    window.addEventListener('resize', scheduleCompute, { passive: true })

    return () => {
      if (raf) cancelAnimationFrame(raf)
      window.clearTimeout(settleTimer)
      window.removeEventListener('scroll', scheduleCompute)
      window.removeEventListener('resize', scheduleCompute)
    }
  }, [isHome, pathname, hash])

  const handleNavClick = (e: MouseEvent<HTMLAnchorElement>, id: NavId) => {
    if (!isHome || !id) return
    const target = document.getElementById(id)
    if (!target) return
    e.preventDefault()
    document.documentElement.classList.remove('intro-locked')
    document.body.classList.add('intro-done')
    target.querySelectorAll('.rv, .ud-tl-item').forEach((el) => el.classList.add('show'))
    setActiveId(id)
    if (window.location.hash !== `#${id}`) {
      window.history.replaceState(null, '', `#${id}`)
    }
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' })
  }

  const effectiveActiveId: NavId = isHome
    ? activeId
    : pathname.startsWith('/projects/')
      ? 'work'
      : ''

  return (
    <nav className={`ud-nav${visible ? ' visible' : ''}`} aria-label="Sections">
      {NAV_ITEMS.map((item) => {
        const isActive = effectiveActiveId === item.id
        return (
          <Link
            key={item.id}
            to={`${prefix}#${item.id}`}
            className={isActive ? 'active' : undefined}
            aria-current={isActive ? 'location' : undefined}
            onClick={(e) => handleNavClick(e, item.id)}
          >
            {item.label}
          </Link>
        )
      })}
    </nav>
  )
}
