import { useEffect, useRef } from 'react'
import { personalInfo } from '../data/personalInfo'

const BULB_COUNT = 16
const BULB_COLORS = ['#ff3b2f', '#ffd23f', '#3fa7ff', '#4cff7a']

type Props = {
  reduced: boolean
  skipSignal: number
  onHintChange: (text: string) => void
  onRevealHero: () => void
  onComplete: () => void
}

export function IdCardFallback({
  reduced,
  skipSignal,
  onHintChange,
  onRevealHero,
  onComplete,
}: Props) {
  const cardRef = useRef<HTMLButtonElement | null>(null)
  const innerRef = useRef<HTMLDivElement | null>(null)
  const wireRef = useRef<SVGPathElement | null>(null)
  const svgRef = useRef<SVGSVGElement | null>(null)
  const bulbRefs = useRef<(SVGCircleElement | null)[]>([])

  const stateRef = useRef({
    x: 0,
    y: 0,
    vx: 0,
    vy: 0,
    r: 0,
    rx: 0,
    ry: 0,
    sc: 1,
    mode: (reduced ? 'idle' : 'drop') as 'drop' | 'idle' | 'drag' | 'float' | 'spin',
    floated: false,
    docked: false,
    revealed: false,
    completed: false,
    spin: null as null | { t0: number; ry0: number; x0: number; y0: number; sc0: number; r0: number },
    drag: null as null | { px: number; py: number; x0: number; y0: number; moved: boolean },
    mx: 0.5,
    my: 0.5,
  })

  const callbacksRef = useRef({ onHintChange, onRevealHero, onComplete })
  callbacksRef.current = { onHintChange, onRevealHero, onComplete }

  const getDock = (W: number, H: number) =>
    W < 700
      ? { x: W * 0.27, y: -H * 0.04, sc: 0.55 }
      : { x: W * 0.25, y: -H * 0.03, sc: 0.82 }

  // Skip intro trigger
  useEffect(() => {
    if (skipSignal === 0) return
    const s = stateRef.current
    const hero = cardRef.current?.parentElement
    const W = hero?.clientWidth ?? window.innerWidth
    const H = hero?.clientHeight ?? window.innerHeight
    const d = getDock(W, H)
    s.x = d.x
    s.y = d.y
    s.sc = d.sc
    s.r = 0
    s.ry = 0
    s.spin = null
    s.docked = true
    s.mode = 'idle'
    cardRef.current?.classList.remove('up')
    if (!s.revealed) {
      s.revealed = true
      callbacksRef.current.onRevealHero()
    }
    if (!s.completed) {
      s.completed = true
      callbacksRef.current.onComplete()
    }
  }, [skipSignal])

  useEffect(() => {
    const card = cardRef.current
    const inner = innerRef.current
    const wire = wireRef.current
    const svg = svgRef.current
    if (!card || !inner || !wire || !svg) return
    const hero = card.parentElement
    if (!hero) return

    let W = 0
    let H = 0
    let cw = 220
    let ch = 330
    let hx = 0
    let topY = 0

    const resize = () => {
      W = hero.clientWidth
      H = hero.clientHeight
      cw = Math.min(230, W * 0.5, H * 0.31)
      ch = cw * 1.5
      card.style.setProperty('--w', `${cw}px`)
      hx = W / 2
      topY = H * 0.19
      svg.setAttribute('viewBox', `0 0 ${W} ${H}`)
    }
    resize()
    window.addEventListener('resize', resize)

    const s = stateRef.current
    if (!reduced && !s.docked) {
      s.y = -(topY + ch + 40)
    }

    const onPointerMoveWindow = (e: PointerEvent) => {
      s.mx = e.clientX / Math.max(1, window.innerWidth)
      s.my = e.clientY / Math.max(1, window.innerHeight)
    }
    window.addEventListener('pointermove', onPointerMoveWindow, { passive: true })

    const ease = (p: number) => (p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2)
    let last = performance.now()
    let raf = 0

    const tick = (t: number) => {
      const f = Math.min(40, t - last) / 16.67
      last = t
      const d = getDock(W, H)

      let tx = 0
      let ty = 0
      let k = 0.012
      let dm = 0.9
      let rT = 0
      let ryT = 0
      let rxT = 0
      let sT = 1

      if (s.docked) {
        tx = d.x
        ty = d.y
        sT = d.sc
      }

      if (s.mode === 'drop') {
        k = 0.011
        dm = 0.945
        if (Math.abs(s.y) < 1 && Math.abs(s.vy) < 0.15) {
          s.mode = 'idle'
        }
      }

      if (s.mode === 'idle' || s.mode === 'drop') {
        ryT = (s.mx - 0.5) * 44
        rxT = (0.5 - s.my) * 24
        rT = Math.sin(t / 2200) * 1.5
      } else if (s.mode === 'float') {
        tx = Math.sin(t / 1500) * W * 0.22
        ty = -H * 0.04 + Math.sin(t / 800) * 18
        k = 0.0065
        dm = 0.93
        ryT = Math.sin(t / 1200) * 28 + (s.mx - 0.5) * 26
        rxT = (0.5 - s.my) * 18
        rT = Math.sin(t / 1000) * 5
        sT = 1.05
      }

      if (s.mode === 'spin' && s.spin) {
        const p = Math.min(1, (t - s.spin.t0) / 1500)
        const e = ease(p)
        s.ry = s.spin.ry0 + 720 * e
        s.x = s.spin.x0 + (d.x - s.spin.x0) * e
        s.y = s.spin.y0 + (d.y - s.spin.y0) * e
        s.sc = s.spin.sc0 + (d.sc - s.spin.sc0) * e + 0.12 * Math.sin(p * Math.PI)
        s.r = s.spin.r0 * (1 - e)
        if (p > 0.45 && !s.revealed) {
          s.revealed = true
          callbacksRef.current.onRevealHero()
        }
        if (p >= 1) {
          s.ry = 0
          s.spin = null
          s.docked = true
          s.mode = 'idle'
          card.classList.remove('up')
          if (!s.completed) {
            s.completed = true
            callbacksRef.current.onComplete()
          }
        }
      } else {
        if (s.mode !== 'drag') {
          s.vx += (tx - s.x) * k * f
          s.vy += (ty - s.y) * k * f
          s.vx *= Math.pow(dm, f)
          s.vy *= Math.pow(dm, f)
          s.x += s.vx * f
          s.y += s.vy * f
        } else {
          s.vx *= 0.8
          s.vy *= 0.8
        }
        const targetRot = Math.max(-35, Math.min(35, rT - s.vx * 1.3))
        s.r += (targetRot - s.r) * 0.09 * f
        s.ry += (ryT - s.ry) * 0.07 * f
        s.rx += (rxT - s.rx) * 0.07 * f
        s.sc += (sT - s.sc) * 0.08 * f
      }

      card.style.transform = `translate3d(${hx + s.x}px, ${topY + s.y}px, 0) rotate(${s.r}deg) scale(${s.sc})`
      inner.style.transform = `perspective(1000px) rotateX(${s.rx}deg) rotateY(${s.ry}deg)`

      // Update Christmas-light lanyard path
      const ax = hx + s.x
      const ay = topY + s.y
      const x0 = W / 2
      const y0 = -20
      const qx = (x0 + ax) / 2
      const qy = ay * 0.52 + 12
      wire.setAttribute('d', `M ${x0} ${y0} Q ${qx} ${qy} ${ax} ${ay + 4}`)

      for (let j = 0; j < BULB_COUNT; j++) {
        const bulb = bulbRefs.current[j]
        if (!bulb) continue
        const u = (j + 0.6) / (BULB_COUNT + 0.2)
        const a = (1 - u) * (1 - u)
        const b = 2 * u * (1 - u)
        const c2 = u * u
        bulb.setAttribute('cx', String(a * x0 + b * qx + c2 * ax))
        bulb.setAttribute('cy', String(a * y0 + b * qy + c2 * (ay + 4)))
        bulb.setAttribute('opacity', reduced ? '1' : String(0.5 + 0.5 * Math.sin(t / 290 + j * 1.7)))
      }

      raf = requestAnimationFrame(tick)
    }

    raf = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', onPointerMoveWindow)
    }
  }, [reduced])

  const triggerTap = () => {
    const s = stateRef.current
    if (s.spin || s.docked) return
    if (s.floated) {
      s.spin = {
        t0: performance.now(),
        ry0: s.ry,
        x0: s.x,
        y0: s.y,
        sc0: s.sc,
        r0: s.r,
      }
      s.mode = 'spin'
      callbacksRef.current.onHintChange('')
      return
    }
    s.floated = true
    s.mode = 'float'
    cardRef.current?.classList.add('up')
    callbacksRef.current.onHintChange('TAP AGAIN TO ENTER')
  }

  const handlePointerDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    const s = stateRef.current
    if (s.spin || s.docked) return
    e.currentTarget.setPointerCapture(e.pointerId)
    s.drag = { px: e.clientX, py: e.clientY, x0: s.x, y0: s.y, moved: false }
    s.mode = 'drag'
  }

  const handlePointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    const s = stateRef.current
    if (!s.drag) return
    const dx = e.clientX - s.drag.px
    const dy = e.clientY - s.drag.py
    if (Math.abs(dx) + Math.abs(dy) > 7) s.drag.moved = true
    if (s.drag.moved) {
      const nx = s.drag.x0 + dx
      const ny = s.drag.y0 + dy
      s.vx = nx - s.x
      s.vy = ny - s.y
      s.x = nx
      s.y = ny
    }
  }

  const handlePointerUp = () => {
    const s = stateRef.current
    if (!s.drag) return
    const wasMoved = s.drag.moved
    s.drag = null
    if (wasMoved) {
      s.floated = true
      s.mode = 'float'
      cardRef.current?.classList.add('up')
      callbacksRef.current.onHintChange('TAP AGAIN TO ENTER')
    } else {
      triggerTap()
    }
  }

  const handlePointerCancel = () => {
    const s = stateRef.current
    s.drag = null
    if (s.floated && !s.docked) s.mode = 'float'
    else s.mode = 'idle'
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      triggerTap()
    }
  }

  return (
    <>
      <svg ref={svgRef} className="ud-lan-svg" aria-hidden="true">
        <defs>
          <filter id="bulbGlow" x="-150%" y="-150%" width="400%" height="400%">
            <feGaussianBlur stdDeviation="3.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        <path ref={wireRef} fill="none" stroke="#1d0b0c" strokeWidth="5" strokeLinecap="round" />
        <g filter="url(#bulbGlow)">
          {Array.from({ length: BULB_COUNT }).map((_, i) => (
            <circle
              key={i}
              ref={(el) => {
                bulbRefs.current[i] = el
              }}
              r={5.2}
              fill={BULB_COLORS[i % BULB_COLORS.length]}
            />
          ))}
        </g>
      </svg>

      <button
        ref={cardRef}
        className="ud-css-card"
        type="button"
        aria-label="My ID card. Tap once to float it, tap again to spin and enter my portfolio."
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerCancel}
        onKeyDown={handleKeyDown}
      >
        <div ref={innerRef} className="ud-css-card-inner">
          <div className="ud-face ud-front">
            <span className="ud-slot" />
            <div className="ud-front-photo">
              <img src={personalInfo.photo} alt={personalInfo.name} draggable={false} />
            </div>
            <div className="ud-front-name">{personalInfo.name}</div>
            <div className="ud-front-role">{personalInfo.title}</div>
            <div className="ud-barcode" />
          </div>
          <div className="ud-face ud-back">
            <span className="ud-back-label">Stack</span>
            {personalInfo.idCardStack.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
        </div>
      </button>
    </>
  )
}
