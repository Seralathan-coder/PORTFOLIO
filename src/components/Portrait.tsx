import { useState } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import placeholder from '../assets/images/portrait-placeholder.svg'

type Props = {
  className?: string
  parallax?: boolean
}

/**
 * Portrait component.
 * To use your real photo:
 * 1. Place your image at: public/portrait.jpg (or .png)
 * 2. It will be picked up automatically.
 * The placeholder is shown when no /portrait.jpg is found.
 */
export function Portrait({ className, parallax = true }: Props) {
  const [src, setSrc] = useState('/portrait.jpg')
  const [fallback, setFallback] = useState(false)

  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const sx = useSpring(mx, { stiffness: 50, damping: 18, mass: 0.6 })
  const sy = useSpring(my, { stiffness: 50, damping: 18, mass: 0.6 })
  const rotateY = useTransform(sx, [-0.5, 0.5], [-6, 6])
  const rotateX = useTransform(sy, [-0.5, 0.5], [5, -5])
  const moveX = useTransform(sx, [-0.5, 0.5], [-10, 10])
  const moveY = useTransform(sy, [-0.5, 0.5], [-8, 8])

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!parallax) return
    const r = e.currentTarget.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width - 0.5
    const y = (e.clientY - r.top) / r.height - 0.5
    mx.set(x)
    my.set(y)
  }

  const handleLeave = () => {
    mx.set(0)
    my.set(0)
  }

  return (
    <motion.div
      className={className}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        perspective: 1200,
        display: 'flex',
        alignItems: 'flex-end',
        justifyContent: 'center',
      }}
    >
      <motion.div
        style={{
          position: 'relative',
          width: 'min(420px, 78vw)',
          height: 'min(620px, 72vh)',
          rotateX: parallax ? rotateX : 0,
          rotateY: parallax ? rotateY : 0,
          x: parallax ? moveX : 0,
          y: parallax ? moveY : 0,
          transformStyle: 'preserve-3d',
          willChange: 'transform',
        }}
      >
        {/* Soft halo behind portrait */}
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            left: '50%',
            top: '12%',
            width: '88%',
            height: '70%',
            transform: 'translateX(-50%)',
            borderRadius: '50%',
            background: 'radial-gradient(ellipse at center, rgba(220,212,200,0.75) 0%, rgba(220,212,200,0.1) 60%, transparent 75%)',
            filter: 'blur(10px)',
            zIndex: 0,
          }}
        />

        <div
          style={{
            position: 'absolute',
            inset: 0,
            overflow: 'hidden',
            zIndex: 1,
            // Editorial vertical fade at bottom
            WebkitMaskImage: 'linear-gradient(to bottom, black 55%, rgba(0,0,0,0.92) 72%, transparent 100%)',
            maskImage: 'linear-gradient(to bottom, black 55%, rgba(0,0,0,0.92) 72%, transparent 100%)',
          }}
        >
          {!fallback ? (
            <img
              src={src}
              alt="Portrait of Seralathan D"
              onError={() => {
                setFallback(true)
                setSrc(placeholder)
              }}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                objectPosition: 'center 18%',
                filter: 'grayscale(100%) contrast(1.08) brightness(0.98)',
                userSelect: 'none',
              }}
              draggable={false}
            />
          ) : (
            <img
              src={placeholder}
              alt="Portrait placeholder for Seralathan D"
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                objectPosition: 'center top',
                filter: 'grayscale(100%) contrast(1.02)',
                userSelect: 'none',
              }}
              draggable={false}
            />
          )}
        </div>

        {/* Subtle frame lines */}
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            top: 18,
            left: 18,
            right: 18,
            bottom: 80,
            border: '1px solid rgba(20,20,18,0.06)',
            zIndex: 3,
            pointerEvents: 'none',
          }}
        />

        {/* Name tag */}
        <div
          style={{
            position: 'absolute',
            left: 0,
            bottom: 28,
            zIndex: 4,
            paddingLeft: 6,
          }}
        >
          <p style={{ fontFamily: 'var(--sans)', fontSize: 9, fontWeight: 600, letterSpacing: '0.28em', textTransform: 'uppercase', color: '#6a665f', marginBottom: 6 }}>
            Software Developer
          </p>
          <p style={{ fontFamily: 'var(--serif)', fontSize: 22, color: '#141412', letterSpacing: '-0.01em', lineHeight: 1 }}>
            Seralathan D
          </p>
        </div>
      </motion.div>
    </motion.div>
  )
}
