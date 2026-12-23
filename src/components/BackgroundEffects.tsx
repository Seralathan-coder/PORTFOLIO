import { useEffect, useRef } from 'react'
import { motion, useMotionValue, useSpring, useMotionTemplate } from 'framer-motion'
import { floatingTechLabels } from '../data/skills'

type Particle = {
  x: number
  y: number
  vx: number
  vy: number
  r: number
  a: number
}

export function BackgroundEffects() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const mouseX = useMotionValue(typeof window !== 'undefined' ? window.innerWidth * 0.5 : 800)
  const mouseY = useMotionValue(typeof window !== 'undefined' ? window.innerHeight * 0.4 : 400)
  const glowX = useSpring(mouseX, { stiffness: 40, damping: 25, mass: 0.8 })
  const glowY = useSpring(mouseY, { stiffness: 40, damping: 25, mass: 0.8 })
  const glowTransform = useMotionTemplate`translate(${glowX}px, ${glowY}px) translate(-50%, -50%)`

  useEffect(() => {
    const handle = (e: MouseEvent) => {
      mouseX.set(e.clientX)
      mouseY.set(e.clientY)
    }
    window.addEventListener('mousemove', handle, { passive: true })
    return () => window.removeEventListener('mousemove', handle)
  }, [mouseX, mouseY])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let w = 0
    let h = 0
    let raf = 0
    let particles: Particle[] = []
    let running = true
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)')

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = window.innerWidth
      h = window.innerHeight
      canvas.width = Math.floor(w * dpr)
      canvas.height = Math.floor(h * dpr)
      canvas.style.width = w + 'px'
      canvas.style.height = h + 'px'
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const makeParticles = () => {
      const count = Math.min(70, Math.floor((w * h) / 22000))
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.22,
        vy: (Math.random() - 0.5) * 0.22,
        r: Math.random() * 1.8 + 0.4,
        a: Math.random() * 0.35 + 0.08,
      }))
    }

    const draw = () => {
      ctx.clearRect(0, 0, w, h)

      // subtle grid lines
      ctx.strokeStyle = 'rgba(20,20,18,0.025)'
      ctx.lineWidth = 1
      const gap = 140
      const offsetX = (Date.now() * 0.002) % gap
      for (let x = -gap + offsetX; x < w + gap; x += gap) {
        ctx.beginPath()
        ctx.moveTo(x, 0)
        ctx.lineTo(x, h)
        ctx.stroke()
      }
      for (let y = 0; y < h + gap; y += gap) {
        ctx.beginPath()
        ctx.moveTo(0, y)
        ctx.lineTo(w, y)
        ctx.stroke()
      }

      // particles
      for (const p of particles) {
        p.x += p.vx
        p.y += p.vy
        if (p.x < -10) p.x = w + 10
        if (p.x > w + 10) p.x = -10
        if (p.y < -10) p.y = h + 10
        if (p.y > h + 10) p.y = -10

        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(20,20,18,${p.a})`
        ctx.fill()
      }

      // connections
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const a = particles[i]
          const b = particles[j]
          const dx = a.x - b.x
          const dy = a.y - b.y
          const d = Math.sqrt(dx * dx + dy * dy)
          if (d < 130) {
            const alpha = (1 - d / 130) * 0.07
            ctx.strokeStyle = `rgba(20,20,18,${alpha})`
            ctx.lineWidth = 0.8
            ctx.beginPath()
            ctx.moveTo(a.x, a.y)
            ctx.lineTo(b.x, b.y)
            ctx.stroke()
          }
        }
      }
    }

    const loop = () => {
      if (!running || reduce.matches) return
      draw()
      raf = requestAnimationFrame(loop)
    }

    const onVisibility = () => {
      if (document.hidden) {
        running = false
        cancelAnimationFrame(raf)
      } else {
        if (!reduce.matches) {
          running = true
          cancelAnimationFrame(raf)
          raf = requestAnimationFrame(loop)
        }
      }
    }

    const onResize = () => {
      resize()
      makeParticles()
      if (reduce.matches) draw()
    }

    resize()
    makeParticles()
    if (reduce.matches) {
      draw()
    } else {
      raf = requestAnimationFrame(loop)
    }

    window.addEventListener('resize', onResize)
    document.addEventListener('visibilitychange', onVisibility)

    return () => {
      running = false
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', onResize)
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [])

  return (
    <div
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 0,
        overflow: 'hidden',
        pointerEvents: 'none',
        background: 'var(--bg)',
      }}
    >
      {/* Warm base gradient */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(ellipse 70% 55% at 50% 40%, #fbf8f3 0%, #f6f1ea 45%, #f0eae1 100%)',
        }}
      />

      {/* Mouse-follow ambient light */}
      <motion.div
        style={{
          position: 'absolute',
          width: 700,
          height: 700,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(255,255,255,0.95) 0%, rgba(255,255,255,0.35) 30%, rgba(255,255,255,0) 70%)',
          filter: 'blur(10px)',
          left: 0,
          top: 0,
          transform: glowTransform,
          opacity: 0.9,
        }}
      />

      {/* Secondary warm glow */}
      <motion.div
        style={{
          position: 'absolute',
          width: 500,
          height: 500,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(232, 223, 208, 0.55) 0%, rgba(232,223,208,0) 70%)',
          right: '10%',
          top: '15%',
          filter: 'blur(20px)',
        }}
        animate={{ y: [0, -25, 0], x: [0, 15, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
      />

      <canvas
        ref={canvasRef}
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', opacity: 0.9 }}
      />

      {/* Floating geometric elements */}
      <motion.div
        style={{
          position: 'absolute',
          top: '12%',
          left: '7%',
          width: 180,
          height: 180,
          border: '1px solid rgba(20,20,18,0.07)',
          borderRadius: '50%',
        }}
        animate={{ rotate: 360 }}
        transition={{ duration: 80, repeat: Infinity, ease: 'linear' }}
      />
      <motion.div
        style={{
          position: 'absolute',
          bottom: '12%',
          right: '8%',
          width: 260,
          height: 260,
          border: '1px solid rgba(20,20,18,0.06)',
          borderRadius: '2px',
          transform: 'rotate(18deg)',
        }}
        animate={{ rotate: [18, 28, 18], y: [0, -10, 0] }}
        transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        style={{
          position: 'absolute',
          top: '58%',
          left: '4%',
          width: 90,
          height: 90,
          border: '1px solid rgba(20,20,18,0.07)',
          transform: 'rotate(45deg)',
        }}
        animate={{ y: [0, 18, 0], rotate: [45, 50, 45] }}
        transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Subtle horizontal line */}
      <motion.div
        style={{
          position: 'absolute',
          top: '22%',
          left: 0,
          right: 0,
          height: 1,
          background: 'linear-gradient(90deg, transparent 0%, rgba(20,20,18,0.05) 20%, rgba(20,20,18,0.05) 80%, transparent 100%)',
        }}
        animate={{ opacity: [0.4, 0.9, 0.4] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Floating tech labels */}
      <div style={{ position: 'absolute', inset: 0 }}>
        {floatingTechLabels.map((label, i) => (
          <FloatingLabel key={label} label={label} index={i} />
        ))}
      </div>
    </div>
  )
}

function FloatingLabel({ label, index }: { label: string; index: number }) {
  const positions = [
    { top: '14%', left: '6%' },
    { top: '20%', right: '7%' },
    { top: '72%', left: '8%' },
    { top: '78%', right: '6%' },
    { top: '42%', left: '2.5%' },
    { top: '46%', right: '2.5%' },
    { top: '88%', left: '42%' },
  ]
  const pos = positions[index % positions.length]
  const duration = 18 + index * 3
  const drift = 10 + (index % 3) * 6

  return (
    <motion.span
      style={{
        position: 'absolute',
        ...pos,
        fontFamily: 'var(--sans)',
        fontSize: 10,
        fontWeight: 500,
        letterSpacing: '0.26em',
        color: 'rgba(20,20,18,0.16)',
        textTransform: 'uppercase',
        whiteSpace: 'nowrap',
        userSelect: 'none',
      }}
      animate={{
        y: [0, -drift, 0, drift * 0.5, 0],
        x: [0, drift * 0.4, 0, -drift * 0.3, 0],
        opacity: [0.55, 0.9, 0.55],
      }}
      transition={{ duration, repeat: Infinity, ease: 'easeInOut', delay: index * 0.7 }}
    >
      {label}
    </motion.span>
  )
}


