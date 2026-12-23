import { useEffect, useRef, useState } from 'react'

export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)
  const labelRef = useRef<HTMLSpanElement>(null)
  const [enabled, setEnabled] = useState(false)
  const [label, setLabel] = useState('')
  const [hovering, setHovering] = useState(false)
  const downRef = useRef(false)

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)')
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setEnabled(finePointer.matches && !reduce.matches)
    update()
    finePointer.addEventListener('change', update)
    reduce.addEventListener('change', update)
    return () => {
      finePointer.removeEventListener('change', update)
      reduce.removeEventListener('change', update)
    }
  }, [])

  useEffect(() => {
    if (!enabled) return

    let mx = window.innerWidth / 2
    let my = window.innerHeight / 2
    let rx = mx
    let ry = my
    let raf = 0
    let visible = false

    const dot = dotRef.current
    const ring = ringRef.current
    if (!dot || !ring) return

    const show = () => {
      if (visible) return
      visible = true
      dot.style.opacity = '1'
      ring.style.opacity = '1'
    }
    const hide = () => {
      visible = false
      dot.style.opacity = '0'
      ring.style.opacity = '0'
    }

    const onMove = (e: MouseEvent) => {
      mx = e.clientX
      my = e.clientY
      const s = downRef.current ? 0.55 : 1
      dot.style.transform = `translate3d(${mx}px, ${my}px, 0) translate(-50%, -50%) scale(${s})`
      show()
    }

    const onLeave = () => hide()
    const onEnter = () => show()
    const onDown = () => { downRef.current = true }
    const onUp = () => { downRef.current = false }

    const interactiveSelector = 'a, button, [role="button"], input, textarea, select, [data-cursor], .cursor-pointer'

    const onOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null
      if (!target) return
      const el = target.closest<HTMLElement>(interactiveSelector)
      if (el) {
        setHovering(true)
        const custom = el.getAttribute('data-cursor')
        if (custom) {
          setLabel(custom)
        } else if (el.tagName === 'A' || el.getAttribute('role') === 'button' || el.tagName === 'BUTTON') {
          // infer
          const text = (el.textContent || '').trim().toLowerCase()
          if (text.includes('project')) setLabel('VIEW')
          else if (text.includes('connect') || text.includes('contact')) setLabel('OPEN')
          else if (text.includes('explore')) setLabel('EXPLORE')
          else setLabel('')
        } else {
          setLabel('')
        }
      } else {
        setHovering(false)
        setLabel('')
      }
    }

    const loop = () => {
      rx += (mx - rx) * 0.14
      ry += (my - ry) * 0.14
      ring.style.transform = `translate3d(${rx}px, ${ry}px, 0) translate(-50%, -50%)`
      raf = requestAnimationFrame(loop)
    }

    window.addEventListener('mousemove', onMove, { passive: true })
    window.addEventListener('mouseover', onOver, { passive: true })
    window.addEventListener('mousedown', onDown)
    window.addEventListener('mouseup', onUp)
    document.documentElement.addEventListener('mouseleave', onLeave)
    document.documentElement.addEventListener('mouseenter', onEnter)
    raf = requestAnimationFrame(loop)

    return () => {
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mouseover', onOver)
      window.removeEventListener('mousedown', onDown)
      window.removeEventListener('mouseup', onUp)
      document.documentElement.removeEventListener('mouseleave', onLeave)
      document.documentElement.removeEventListener('mouseenter', onEnter)
      cancelAnimationFrame(raf)
    }
  }, [enabled])

  useEffect(() => {
    if (!enabled) return
    const body = document.body
    body.style.cursor = 'none'
    const style = document.createElement('style')
    style.id = 'cursor-hide-style'
    style.textContent = `@media (pointer: fine) { *, *::before, *::after { cursor: none !important; } }`
    document.head.appendChild(style)
    return () => {
      body.style.cursor = ''
      style.remove()
    }
  }, [enabled])

  if (!enabled) return null

  const ringSize = hovering ? 64 : 34
  const dotSize = hovering ? 4 : 6

  return (
    <>
      <div
        ref={ringRef}
        aria-hidden="true"
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: ringSize,
          height: ringSize,
          borderRadius: '50%',
          border: `1px solid ${hovering ? 'rgba(20,20,18,0.55)' : 'rgba(20,20,18,0.25)'}`,
          background: hovering ? 'rgba(246,241,234,0.35)' : 'transparent',
          backdropFilter: hovering ? 'blur(2px)' : 'none',
          pointerEvents: 'none',
          zIndex: 9999,
          opacity: 0,
          transition: 'width 0.32s cubic-bezier(0.22,1,0.36,1), height 0.32s cubic-bezier(0.22,1,0.36,1), background-color 0.28s ease, border-color 0.28s ease, opacity 0.2s ease',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          willChange: 'transform',
        }}
      >
        <span
          ref={labelRef}
          style={{
            fontSize: 8,
            fontWeight: 600,
            letterSpacing: '0.14em',
            textTransform: 'uppercase',
            color: '#141412',
            opacity: label ? 1 : 0,
            transform: label ? 'scale(1)' : 'scale(0.85)',
            transition: 'opacity 0.2s ease, transform 0.2s ease',
            whiteSpace: 'nowrap',
            padding: '0 6px',
          }}
        >
          {label}
        </span>
      </div>
      <div
        ref={dotRef}
        aria-hidden="true"
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: dotSize,
          height: dotSize,
          borderRadius: '50%',
          background: '#141412',
          pointerEvents: 'none',
          zIndex: 10000,
          opacity: 0,
          transition: 'width 0.2s ease, height 0.2s ease, opacity 0.2s ease',
          willChange: 'transform',
          transform: 'translate(-50%, -50%) scale(1)',
        }}
      />
    </>
  )
}
