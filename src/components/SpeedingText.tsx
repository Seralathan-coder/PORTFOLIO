import { useState } from 'react'
import { motion } from 'framer-motion'

type SpeedingTextProps = {
  text: string
  reduced?: boolean
  className?: string
}

/**
 * Speeding Text kinetic effect:
 * - Subtle continuous speed sheen sweeps across the characters.
 * - On hover, characters lean into a sharp forward shear with staggered
 *   high-velocity lunge + speed-trail echo and horizontal motion streaks,
 *   then snap back crisply while staying fully readable.
 */
export function SpeedingText({ text, reduced = false, className = '' }: SpeedingTextProps) {
  const [hovered, setHovered] = useState(false)
  const chars = Array.from(text)

  if (reduced) {
    return <span className={className}>{text}</span>
  }

  return (
    <span
      className={`ud-speed-text${hovered ? ' speeding' : ''}${className ? ` ${className}` : ''}`}
      aria-label={text}
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={() => setHovered(false)}
    >
      <span className="ud-speed-track" aria-hidden="true">
        {chars.map((char, idx) => (
          <motion.span
            key={`${char}-${idx}`}
            className={`ud-speed-char${char === ' ' ? ' space' : ''}`}
            initial={false}
            animate={
              hovered
                ? {
                    x: [0, 7, 2],
                    skewX: [-4, -18, -10],
                    opacity: [1, 0.92, 1],
                  }
                : {
                    x: 0,
                    skewX: 0,
                    opacity: 1,
                  }
            }
            transition={
              hovered
                ? {
                    duration: 0.42,
                    delay: idx * 0.022,
                    ease: [0.22, 1, 0.36, 1],
                  }
                : {
                    type: 'spring',
                    stiffness: 320,
                    damping: 24,
                  }
            }
          >
            {char === ' ' ? '\u00A0' : char}
          </motion.span>
        ))}
      </span>
      <span className="ud-speed-streak" aria-hidden="true" />
      <span className="ud-speed-streak alt" aria-hidden="true" />
    </span>
  )
}
