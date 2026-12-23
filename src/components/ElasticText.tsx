import { useState } from 'react'
import { motion } from 'framer-motion'

const ELASTIC_SPRING = {
  type: 'spring' as const,
  stiffness: 360,
  damping: 12,
  mass: 0.68,
}

type ElasticTextProps = {
  text: string
  reduced?: boolean
  className?: string
  accentFrom?: number
  stretchScale?: number
}

/**
 * Interactive Elastic Lettering: hovering/sliding across letters stretches
 * them with rubber-band spring physics and smooth neighbor falloff.
 */
export function ElasticText({
  text,
  reduced = false,
  className = '',
  accentFrom,
  stretchScale = 0.34,
}: ElasticTextProps) {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null)
  const chars = Array.from(text)

  return (
    <span
      className={`ud-elastic-line${className ? ` ${className}` : ''}`}
      onPointerLeave={() => setHoveredIdx(null)}
      aria-label={text}
    >
      {chars.map((char, idx) => {
        const isSpace = char === ' '
        const isAccent = accentFrom !== undefined && idx >= accentFrom
        const distance = hoveredIdx === null ? 99 : Math.abs(hoveredIdx - idx)
        const influence = distance === 0 ? 1 : distance === 1 ? 0.56 : distance === 2 ? 0.22 : 0

        if (isSpace) {
          return (
            <span key={`sp-${idx}`} className="ud-elastic-space" aria-hidden="true">
              {'\u00A0'}
            </span>
          )
        }

        return (
          <motion.span
            key={`${char}-${idx}`}
            aria-hidden="true"
            className={`ud-elastic-glyph${isAccent ? ' accent' : ''}`}
            onPointerEnter={() => setHoveredIdx(idx)}
            animate={
              reduced
                ? undefined
                : {
                    scaleY: 1 + influence * stretchScale,
                    scaleX: 1 + influence * (stretchScale * 0.32),
                    y: -influence * 10,
                    rotate:
                      hoveredIdx === null || distance === 0
                        ? 0
                        : (idx < hoveredIdx ? -1 : 1) * influence * 4,
                  }
            }
            transition={ELASTIC_SPRING}
          >
            {char}
          </motion.span>
        )
      })}
    </span>
  )
}
