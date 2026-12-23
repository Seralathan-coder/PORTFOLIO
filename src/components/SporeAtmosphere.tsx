import { useEffect, useRef } from 'react'

type Spore = {
  x: number
  y: number
  r: number
  v: number
  a: number
  phase: number
}

type Spark = {
  x: number
  y: number
  vx: number
  vy: number
  r: number
  life: number
  decay: number
}

type Segment = {
  x1: number
  y1: number
  x2: number
  y2: number
  width: number
  alpha: number
}

function generateBolt(
  startX: number,
  startY: number,
  endX: number,
  endY: number,
  depth = 0,
  width = 4.6
): Segment[] {
  const segments: Segment[] = []
  const steps = depth === 0 ? 20 : 9
  let x = startX
  let y = startY
  const dx = (endX - startX) / steps
  const dy = (endY - startY) / steps
  const jitter = depth === 0 ? 74 : 36

  for (let i = 1; i <= steps; i++) {
    const t = i / steps
    const nextX =
      i === steps
        ? endX
        : startX + dx * i + (Math.random() - 0.5) * jitter * (1 - t * 0.2)
    const nextY = i === steps ? endY : startY + dy * i + (Math.random() - 0.5) * 18
    segments.push({
      x1: x,
      y1: y,
      x2: nextX,
      y2: nextY,
      width: Math.max(0.9, width * (1 - t * 0.42)),
      alpha: depth === 0 ? 1 : 0.78,
    })

    // Recursive branching veins
    if (depth < 2 && i > 1 && i < steps - 1 && Math.random() < (depth === 0 ? 0.42 : 0.28)) {
      const branchDir = Math.random() < 0.5 ? -1 : 1
      const branchLenX = branchDir * (90 + Math.random() * 190)
      const branchLenY = 90 + Math.random() * 230
      segments.push(
        ...generateBolt(nextX, nextY, nextX + branchLenX, nextY + branchLenY, depth + 1, width * 0.58)
      )
    }

    x = nextX
    y = nextY
  }

  return segments
}

export function SporeAtmosphere({ reduced }: { reduced: boolean }) {
  const sporeCanvasRef = useRef<HTMLCanvasElement | null>(null)
  const boltCanvasRef = useRef<HTMLCanvasElement | null>(null)
  const stormGlowRef = useRef<HTMLDivElement | null>(null)
  const flashRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const canvas = sporeCanvasRef.current
    const boltCanvas = boltCanvasRef.current
    if (!canvas || !boltCanvas || reduced) return
    const ctx = canvas.getContext('2d')
    const bCtx = boltCanvas.getContext('2d')
    if (!ctx || !bCtx) return

    let width = (canvas.width = boltCanvas.width = window.innerWidth)
    let height = (canvas.height = boltCanvas.height = window.innerHeight)
    const count = width < 760 ? 40 : 72

    const spores: Spore[] = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 2.0 + 0.5,
      v: Math.random() * 0.4 + 0.12,
      a: Math.random() * 0.35 + 0.12,
      phase: Math.random() * Math.PI * 2,
    }))

    const onResize = () => {
      width = canvas.width = boltCanvas.width = window.innerWidth
      height = canvas.height = boltCanvas.height = window.innerHeight
    }
    window.addEventListener('resize', onResize, { passive: true })

    let activeSegments: Segment[] = []
    let sparks: Spark[] = []
    let boltOpacity = 0
    let cloudBurst = 0
    let strikeOriginX = width * 0.35
    let secondaryTimeout = 0
    let tertiaryTimeout = 0

    const spawnSparks = (segments: Segment[], amount: number) => {
      if (segments.length === 0) return
      for (let i = 0; i < amount; i++) {
        const seg = segments[Math.floor(Math.random() * segments.length)]
        const t = Math.random()
        const sx = seg.x1 + (seg.x2 - seg.x1) * t
        const sy = seg.y1 + (seg.y2 - seg.y1) * t
        const angle = Math.random() * Math.PI * 2
        const speed = 0.5 + Math.random() * 1.8
        sparks.push({
          x: sx,
          y: sy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 0.3,
          r: 0.8 + Math.random() * 1.6,
          life: 1,
          decay: 0.018 + Math.random() * 0.022,
        })
      }
      if (sparks.length > 100) {
        sparks = sparks.slice(sparks.length - 100)
      }
    }

    const drawBolts = () => {
      bCtx.clearRect(0, 0, width, height)

      // Soft low-red atmospheric glow around strike origin
      if (cloudBurst > 0.01) {
        const sky = bCtx.createRadialGradient(
          strikeOriginX,
          height * 0.24,
          10,
          strikeOriginX,
          height * 0.34,
          Math.max(width, height) * 0.42
        )
        sky.addColorStop(0, `rgba(148, 18, 28, ${cloudBurst * 0.16})`)
        sky.addColorStop(0.5, `rgba(92, 10, 18, ${cloudBurst * 0.08})`)
        sky.addColorStop(1, 'rgba(4, 4, 7, 0)')
        bCtx.fillStyle = sky
        bCtx.fillRect(0, 0, width, height)
      }

      if (boltOpacity <= 0.01 || activeSegments.length === 0) return

      bCtx.save()
      bCtx.lineCap = 'round'
      bCtx.lineJoin = 'round'

      // Outer muted crimson bloom (subtle so text stays crisp in front)
      bCtx.shadowColor = '#7d0d18'
      bCtx.shadowBlur = 26
      for (const seg of activeSegments) {
        bCtx.strokeStyle = `rgba(130, 16, 26, ${boltOpacity * 0.42 * seg.alpha})`
        bCtx.lineWidth = seg.width * 3.4
        bCtx.beginPath()
        bCtx.moveTo(seg.x1, seg.y1)
        bCtx.lineTo(seg.x2, seg.y2)
        bCtx.stroke()
      }

      // Mid low-red arc
      bCtx.shadowColor = '#b01828'
      bCtx.shadowBlur = 12
      for (const seg of activeSegments) {
        bCtx.strokeStyle = `rgba(176, 28, 42, ${boltOpacity * 0.56 * seg.alpha})`
        bCtx.lineWidth = seg.width * 1.35
        bCtx.beginPath()
        bCtx.moveTo(seg.x1, seg.y1)
        bCtx.lineTo(seg.x2, seg.y2)
        bCtx.stroke()
      }

      // Soft dim rose-red core vein
      bCtx.shadowColor = '#e05862'
      bCtx.shadowBlur = 6
      for (const seg of activeSegments) {
        bCtx.strokeStyle = `rgba(225, 112, 118, ${boltOpacity * 0.62 * seg.alpha})`
        bCtx.lineWidth = seg.width * 0.55
        bCtx.beginPath()
        bCtx.moveTo(seg.x1, seg.y1)
        bCtx.lineTo(seg.x2, seg.y2)
        bCtx.stroke()
      }

      bCtx.restore()
    }

    const pulseFlash = (peak: number, fadeMs: number) => {
      const el = flashRef.current
      if (el) {
        el.style.transition = 'none'
        el.style.opacity = String(peak)
        requestAnimationFrame(() => {
          el.style.transition = `opacity ${fadeMs}ms ease-out`
          el.style.opacity = '0'
        })
      }
      const glow = stormGlowRef.current
      if (glow) {
        glow.style.transition = 'none'
        glow.style.opacity = '0.78'
        requestAnimationFrame(() => {
          glow.style.transition = `opacity ${Math.round(fadeMs * 1.6)}ms ease-out`
          glow.style.opacity = '0.42'
        })
      }
    }

    const strike = () => {
      const startX = width * (0.1 + Math.random() * 0.8)
      const endX = startX + (Math.random() - 0.5) * width * 0.3
      const endY = height * (0.72 + Math.random() * 0.28)
      strikeOriginX = startX
      activeSegments = generateBolt(startX, -20, endX, endY, 0, 3.6)
      boltOpacity = 0.62
      cloudBurst = 0.58
      spawnSparks(activeSegments, 16)
      pulseFlash(0.08, 340)

      // Authentic multi-flicker thunder cadence
      window.clearTimeout(secondaryTimeout)
      window.clearTimeout(tertiaryTimeout)
      secondaryTimeout = window.setTimeout(() => {
        boltOpacity = 0.56
        cloudBurst = 0.46
        pulseFlash(0.06, 420)
        const sx2 = width * (0.12 + Math.random() * 0.76)
        const extra = generateBolt(sx2, -20, sx2 + (Math.random() - 0.5) * 260, height * 0.85, 1, 2.5)
        activeSegments = [...activeSegments, ...extra]
        spawnSparks(extra, 10)
      }, 120)

      tertiaryTimeout = window.setTimeout(() => {
        cloudBurst = 0.28
        boltOpacity = Math.max(boltOpacity, 0.34)
      }, 310)
    }

    const onManualThunder = () => strike()
    window.addEventListener('ud-thunder', onManualThunder)

    let stormTimer = window.setTimeout(() => {
      strike()
      scheduleNext()
    }, 1000)

    const scheduleNext = () => {
      stormTimer = window.setTimeout(() => {
        strike()
        scheduleNext()
      }, 4200 + Math.random() * 4200)
    }

    let raf = 0
    const tick = () => {
      ctx.clearRect(0, 0, width, height)

      // Subtle atmospheric ash & muted crimson embers
      for (const p of spores) {
        p.y -= p.v
        p.x += Math.sin(p.y / 64 + p.phase) * 0.32
        if (p.y < -8) {
          p.y = height + 8
          p.x = Math.random() * width
        }
        ctx.fillStyle = `rgba(218, 192, 185, ${p.a * 0.72})`
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fill()
      }

      // Subtle low-red ember sparks emitted by lightning strikes
      if (sparks.length > 0) {
        ctx.save()
        for (let i = sparks.length - 1; i >= 0; i--) {
          const s = sparks[i]
          s.x += s.vx
          s.y += s.vy
          s.vy += 0.03
          s.life -= s.decay
          if (s.life <= 0) {
            sparks.splice(i, 1)
            continue
          }
          ctx.shadowBlur = 7
          ctx.shadowColor = '#b01828'
          ctx.fillStyle = `rgba(220, 96, 102, ${s.life * 0.65})`
          ctx.beginPath()
          ctx.arc(s.x, s.y, s.r * (0.6 + s.life * 0.4), 0, Math.PI * 2)
          ctx.fill()
        }
        ctx.restore()
      }

      if (boltOpacity > 0.01 || cloudBurst > 0.01) {
        drawBolts()
        boltOpacity *= 0.91
        cloudBurst *= 0.93
      } else if (activeSegments.length > 0) {
        bCtx.clearRect(0, 0, width, height)
        activeSegments = []
      }

      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', onResize)
      window.removeEventListener('ud-thunder', onManualThunder)
      window.clearTimeout(stormTimer)
      window.clearTimeout(secondaryTimeout)
      window.clearTimeout(tertiaryTimeout)
    }
  }, [reduced])

  return (
    <>
      <div className="ud-storm-clouds" aria-hidden="true" />
      <div ref={stormGlowRef} className="ud-storm-horizon" aria-hidden="true" />
      <canvas ref={boltCanvasRef} className="ud-bolts" aria-hidden="true" />
      <canvas ref={sporeCanvasRef} className="ud-spores" aria-hidden="true" />
      <div className="ud-vignette" aria-hidden="true" />
      <div className="ud-grain" aria-hidden="true" />
      <div ref={flashRef} className="ud-flash" aria-hidden="true" />
    </>
  )
}
