import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { motion } from 'framer-motion'

type ScatterOffset = {
  x: number
  y: number
  rotate: number
  scale: number
}

const SCATTER_SPRING = {
  type: 'spring' as const,
  stiffness: 240,
  damping: 16,
  mass: 0.72,
}

const RETURN_SPRING = {
  type: 'spring' as const,
  stiffness: 210,
  damping: 18,
  mass: 0.8,
}

/** Deterministic pseudo-random offset per character index so scatter feels organic & repeatable */
function seededOffset(idx: number): ScatterOffset {
  const s1 = Math.sin(idx * 127.1 + 311.7) * 43758.5453
  const s2 = Math.sin(idx * 269.5 + 183.3) * 43758.5453
  const s3 = Math.sin(idx * 419.2 + 371.9) * 43758.5453
  const r1 = (s1 - Math.floor(s1)) * 2 - 1 // -1..1
  const r2 = (s2 - Math.floor(s2)) * 2 - 1 // -1..1
  const r3 = (s3 - Math.floor(s3)) * 2 - 1 // -1..1
  return {
    x: r1 * 34,
    y: r2 * 28 - (idx % 2 === 0 ? 12 : -10),
    rotate: r3 * 28,
    scale: 1 + Math.abs(r1) * 0.14,
  }
}

type ScatterTextProps = {
  text: string
  reduced?: boolean
  className?: string
}

/**
 * Interactive Text Scatter effect:
 * - On hover/pointer move across the title, letters near the cursor scatter outward
 *   with smooth spring physics and settle back neatly when the pointer leaves.
 * - Clicking/tapping triggers a brief full-line scatter burst and re-assembly.
 */
export function ScatterText({ text, reduced = false, className = '' }: ScatterTextProps) {
  const chars = useMemo(() => Array.from(text), [text])
  const offsets = useMemo(() => chars.map((_, i) => seededOffset(i)), [chars])
  const charRefs = useRef<(HTMLSpanElement | null)[]>([])
  const burstTimerRef = useRef<number>(0)

  const [burst, setBurst] = useState(false)
  const [pointer, setPointer] = useState<{ x: number; y: number } | null>(null)
  const [centers, setCenters] = useState<{ x: number; y: number }[]>([])

  const measureCenters = useCallback(() => {
    setCenters(
      charRefs.current.map((el) => {
        if (!el) return { x: -9999, y: -9999 }
        const r = el.getBoundingClientRect()
        return { x: r.left + r.width / 2, y: r.top + r.height / 2 }
      })
    )
  }, [])

  useEffect(() => {
    return () => window.clearTimeout(burstTimerRef.current)
  }, [])

  const handlePointerEnter = (e: React.PointerEvent<HTMLSpanElement>) => {
    if (reduced) return
    measureCenters()
    setPointer({ x: e.clientX, y: e.clientY })
  }

  const handlePointerMove = (e: React.PointerEvent<HTMLSpanElement>) => {
    if (reduced) return
    if (centers.length === 0) measureCenters()
    setPointer({ x: e.clientX, y: e.clientY })
  }

  const handlePointerLeave = () => {
    setPointer(null)
  }

  const handleClick = () => {
    if (reduced) return
    setBurst(true)
    window.clearTimeout(burstTimerRef.current)
    burstTimerRef.current = window.setTimeout(() => setBurst(false), 680)
  }

  return (
    <span
      className={`ud-scatter-line${className ? ` ${className}` : ''}`}
      aria-label={text}
      onPointerEnter={handlePointerEnter}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onClick={handleClick}
    >
      {chars.map((char, idx) => {
        if (char === ' ') {
          return (
            <span key={`sp-${idx}`} className="ud-scatter-space" aria-hidden="true">
              {'\u00A0'}
            </span>
          )
        }

        let targetX = 0
        let targetY = 0
        let targetRotate = 0
        let targetScale = 1
        let isActive = false

        if (!reduced) {
          const base = offsets[idx]
          if (burst) {
            targetX = base.x * 1.15
            targetY = base.y * 1.15
            targetRotate = base.rotate * 1.15
            targetScale = base.scale
            isActive = true
          } else if (pointer && centers[idx]) {
            const dx = centers[idx].x - pointer.x
            const dy = centers[idx].y - pointer.y
            const dist = Math.hypot(dx, dy)
            const radius = 140
            if (dist < radius) {
              const force = Math.pow(1 - dist / radius, 1.35)
              const normX = dist > 0.01 ? dx / dist : base.x / 30
              const normY = dist > 0.01 ? dy / dist : base.y / 30
              targetX = normX * 26 * force + base.x * 0.45 * force
              targetY = normY * 20 * force + base.y * 0.45 * force
              targetRotate = base.rotate * force
              targetScale = 1 + (base.scale - 1) * force
              isActive = true
            }
          }
        }

        return (
          <motion.span
            key={`${char}-${idx}`}
            ref={(el) => {
              charRefs.current[idx] = el
            }}
            aria-hidden="true"
            className="ud-scatter-char"
            animate={
              reduced
                ? undefined
                : {
                    x: targetX,
                    y: targetY,
                    rotate: targetRotate,
                    scale: targetScale,
                    opacity: isActive ? 0.9 : 1,
                  }
            }
            transition={isActive ? SCATTER_SPRING : RETURN_SPRING}
          >
            {char}
          </motion.span>
        )
      })}
    </span>
  )
}
