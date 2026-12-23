import { useState, useRef } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { useReducedMotion } from '../hooks/useReducedMotion'

export type CardDef = {
  id: string
  label: string
  title: string
  description: string
  to: string
  accent?: string
}

export const cardDefs: CardDef[] = [
  { id: 'about', label: '01 / PROFILE', title: 'About Me', description: 'Discover the developer behind the code.', to: '/about' },
  { id: 'skills', label: '02 / CRAFT', title: 'Skills', description: 'Technologies I use to build software.', to: '/skills' },
  { id: 'projects', label: '03 / WORK', title: 'Projects', description: "Explore the applications I've developed.", to: '/projects' },
  { id: 'experience', label: '04 / JOURNEY', title: 'Experience', description: 'My journey into software development.', to: '/experience' },
  { id: 'contact', label: '05 / CONNECT', title: 'Contact', description: "Let's connect and build something.", to: '/contact' },
]

type Props = {
  mouseX: ReturnType<typeof useMotionValue<number>>
  mouseY: ReturnType<typeof useMotionValue<number>>
}

const desktopPositions: Record<string, { left: string; top: string; width: number; rotate: number; depth: number }> = {
  about:      { left: '3%',  top: '74%', width: 215, rotate: -6,  depth: 40 },
  skills:     { left: '74%', top: '10%', width: 215, rotate: 6,   depth: 20 },
  projects:   { left: '56%', top: '4%',  width: 225, rotate: -4,  depth: 60 },
  experience: { left: '78%', top: '46%', width: 215, rotate: -5,  depth: 30 },
  contact:    { left: '62%', top: '74%', width: 215, rotate: 5,   depth: 25 },
}

export function FloatingCards({ mouseX, mouseY }: Props) {
  const [selected, setSelected] = useState<string | null>(null)
  const [hovered, setHovered] = useState<string | null>(null)
  const navigate = useNavigate()
  const reduced = useReducedMotion()
  const lockRef = useRef(false)

  const handleSelect = (card: CardDef) => {
    if (lockRef.current) return
    lockRef.current = true
    setSelected(card.id)
    // Allow the unfold/zoom animation to play, then navigate.
    window.setTimeout(() => {
      navigate(card.to)
      // unlock after navigation tick
      window.setTimeout(() => { lockRef.current = false }, 400)
    }, 850)
  }

  return (
    <div
      className="floating-cards-layer"
      style={{
        position: 'absolute',
        inset: 0,
        zIndex: 20,
        pointerEvents: 'none',
      }}
    >
      {cardDefs.map((card, index) => (
        <FloatingCard
          key={card.id}
          card={card}
          index={index}
          pos={desktopPositions[card.id]}
          mouseX={mouseX}
          mouseY={mouseY}
          selected={selected}
          hovered={hovered}
          anySelected={selected !== null}
          reduced={reduced}
          onHover={(v) => setHovered(v ? card.id : null)}
          onSelect={() => handleSelect(card)}
        />
      ))}

      {/* Mobile/tablet list fallback is rendered inside hero separately */}
    </div>
  )
}

function FloatingCard({
  card,
  index,
  pos,
  mouseX,
  mouseY,
  selected,
  hovered,
  anySelected,
  reduced,
  onHover,
  onSelect,
}: {
  card: CardDef
  index: number
  pos: { left: string; top: string; width: number; rotate: number; depth: number }
  mouseX: ReturnType<typeof useMotionValue<number>>
  mouseY: ReturnType<typeof useMotionValue<number>>
  selected: string | null
  hovered: string | null
  anySelected: boolean
  reduced: boolean
  onHover: (v: boolean) => void
  onSelect: () => void
}) {
  const isSelected = selected === card.id
  const isHovered = hovered === card.id
  const isOther = anySelected && !isSelected

  // Mouse-driven tilt
  const tiltX = useTransform(mouseY, [-0.5, 0.5], [8, -8])
  const tiltY = useTransform(mouseX, [-0.5, 0.5], [-10, 10])
  const smoothTiltX = useSpring(tiltX, { stiffness: 80, damping: 18 })
  const smoothTiltY = useSpring(tiltY, { stiffness: 80, damping: 18 })

  // Per-card float offsets
  const floatDur = 7 + index * 0.9
  const floatY = [0, -12 - (index % 3) * 4, 2, -8, 0]
  const floatX = [0, 6 + (index % 2) * 4, -4, 5, 0]
  const floatRot = [pos.rotate, pos.rotate + 1.8, pos.rotate - 1.2, pos.rotate + 0.8, pos.rotate]
  const floatZ = [pos.depth, pos.depth + 18, pos.depth + 6, pos.depth + 14, pos.depth]

  const zIndex = isSelected ? 80 : isHovered ? 60 : 20 + index

  return (
    <motion.div
      className="floating-card-wrap"
      data-cursor="Explore"
      style={{
        position: 'absolute',
        left: pos.left,
        top: pos.top,
        width: `min(${pos.width}px, 18vw)`,
        perspective: 1200,
        pointerEvents: anySelected && !isSelected ? 'none' : 'auto',
        zIndex,
        transformStyle: 'preserve-3d',
      }}
      initial={{ opacity: 0, y: 40, scale: 0.85, filter: 'blur(8px)' }}
      animate={
        isSelected
          ? {
              opacity: 1,
              x: 0,
              y: -30,
              scale: 1.28,
              rotateX: 0,
              rotateY: 0,
              rotateZ: 0,
              filter: 'blur(0px)',
              z: 140,
            }
          : isOther
          ? {
              opacity: 0.12,
              scale: 0.8,
              filter: 'blur(3px)',
              x: index % 2 === 0 ? -70 : 70,
              y: index < 3 ? -40 : 40,
              rotateZ: pos.rotate,
            }
          : {
              opacity: 1,
              scale: isHovered ? 1.06 : 1,
              filter: 'blur(0px)',
              y: reduced ? 0 : floatY,
              x: reduced ? 0 : floatX,
              rotateZ: reduced ? pos.rotate : floatRot,
              z: isHovered ? pos.depth + 55 : (reduced ? pos.depth : floatZ),
            }
      }
      transition={
        isSelected
          ? { duration: 0.75, ease: [0.22, 1, 0.36, 1] }
          : isOther
          ? { duration: 0.6, ease: [0.22, 1, 0.36, 1] }
          : isHovered
          ? { duration: 0.35, ease: [0.22, 1, 0.36, 1] }
          : { duration: floatDur, repeat: Infinity, ease: 'easeInOut', delay: index * 0.35 }
      }
      onMouseEnter={() => onHover(true)}
      onMouseLeave={() => onHover(false)}
    >
      <motion.button
        type="button"
        onClick={onSelect}
        aria-label={`Open ${card.title} page`}
        data-cursor="Explore"
        style={{
          width: '100%',
          textAlign: 'left',
          padding: 0,
          background: 'none',
          border: 'none',
          cursor: 'pointer',
          transformStyle: 'preserve-3d',
          perspective: 1000,
          display: 'block',
        }}
        whileTap={{ scale: 0.985 }}
      >
        <motion.div
          style={{
            position: 'relative',
            transformStyle: 'preserve-3d',
            rotateX: isHovered || isSelected ? 0 : smoothTiltX,
            rotateY: isHovered || isSelected ? 0 : smoothTiltY,
          }}
        >
          {/* Top folding flap */}
          <motion.div
            aria-hidden="true"
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              height: 34,
              background: 'linear-gradient(to bottom, rgba(255,255,255,0.72), rgba(255,255,255,0.45))',
              border: '1px solid rgba(255,255,255,0.7)',
              borderBottom: 'none',
              borderRadius: '2px 2px 0 0',
              transformOrigin: 'bottom center',
              backfaceVisibility: 'hidden',
              zIndex: 2,
              boxShadow: '0 -2px 8px rgba(20,20,18,0.03)',
            }}
            animate={
              reduced
                ? { rotateX: 0 }
                : isSelected
                ? { rotateX: -115, opacity: 0 }
                : isHovered
                ? { rotateX: -18 }
                : { rotateX: [-28, -8, -22, -10, -28] }
            }
            transition={
              isSelected
                ? { duration: 0.7, ease: [0.22, 1, 0.36, 1] }
                : isHovered
                ? { duration: 0.4, ease: [0.22, 1, 0.36, 1] }
                : { duration: floatDur + 1.5, repeat: Infinity, ease: 'easeInOut', delay: index * 0.2 }
            }
          />

          {/* Main card body */}
          <motion.div
            style={{
              position: 'relative',
              padding: '24px 22px 20px',
              background: 'linear-gradient(180deg, rgba(255,255,255,0.58) 0%, rgba(255,255,255,0.38) 100%)',
              backdropFilter: 'blur(18px) saturate(115%)',
              WebkitBackdropFilter: 'blur(18px) saturate(115%)',
              border: '1px solid rgba(255,255,255,0.72)',
              boxShadow: isHovered || isSelected
                ? '0 24px 60px rgba(20,20,18,0.16), 0 4px 10px rgba(20,20,18,0.06), inset 0 1px 0 rgba(255,255,255,0.9)'
                : '0 14px 36px rgba(20,20,18,0.10), 0 2px 6px rgba(20,20,18,0.04), inset 0 1px 0 rgba(255,255,255,0.9)',
              borderRadius: 2,
              transformStyle: 'preserve-3d',
              overflow: 'hidden',
              minHeight: 142,
            }}
          >
            {/* top shine */}
            <div
              aria-hidden="true"
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                height: 1,
                background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.9), transparent)',
              }}
            />
            {/* fold line */}
            <div
              aria-hidden="true"
              style={{
                position: 'absolute',
                top: '46%',
                left: 16,
                right: 16,
                height: 1,
                background: 'rgba(20,20,18,0.05)',
                transform: 'translateZ(1px)',
              }}
            />

            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 12, marginBottom: 22, position: 'relative' }}>
              <span
                style={{
                  fontFamily: 'var(--sans)',
                  fontSize: 9,
                  fontWeight: 600,
                  letterSpacing: '0.2em',
                  textTransform: 'uppercase',
                  color: '#7a7670',
                  display: 'block',
                }}
              >
                {card.label}
              </span>
              <motion.span
                style={{
                  color: '#141412',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: 24,
                  height: 24,
                  flexShrink: 0,
                }}
                animate={{ x: isHovered ? 2 : 0, y: isHovered ? -2 : 0 }}
                transition={{ duration: 0.25 }}
              >
                <ArrowUpRight size={16} strokeWidth={1.4} />
              </motion.span>
            </div>

            <p
              style={{
                fontFamily: 'var(--serif)',
                fontSize: 30,
                lineHeight: 1,
                letterSpacing: '-0.02em',
                color: '#141412',
                marginBottom: 10,
                position: 'relative',
              }}
            >
              {card.title}
            </p>
            <p
              style={{
                fontFamily: 'var(--sans)',
                fontSize: 12,
                lineHeight: 1.7,
                color: '#5f5c56',
                maxWidth: 210,
                position: 'relative',
              }}
            >
              {card.description}
            </p>

            <motion.div
              style={{
                marginTop: 16,
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
                fontSize: 10,
                fontWeight: 600,
                letterSpacing: '0.16em',
                textTransform: 'uppercase',
                color: '#141412',
                overflow: 'hidden',
              }}
              initial={false}
              animate={{ opacity: isHovered || isSelected ? 1 : 0, y: isHovered || isSelected ? 0 : 8 }}
              transition={{ duration: 0.25 }}
            >
              <span>Explore</span>
              <span style={{ width: 18, height: 1, background: '#141412', display: 'inline-block' }} />
            </motion.div>
          </motion.div>

          {/* Bottom folding flap */}
          <motion.div
            aria-hidden="true"
            style={{
              position: 'absolute',
              bottom: -18,
              left: 8,
              right: 8,
              height: 26,
              background: 'linear-gradient(to top, rgba(232,227,219,0.7), rgba(255,255,255,0.35))',
              border: '1px solid rgba(255,255,255,0.55)',
              borderTop: 'none',
              borderRadius: '0 0 2px 2px',
              transformOrigin: 'top center',
              backfaceVisibility: 'hidden',
              zIndex: 0,
              filter: 'blur(0.2px)',
            }}
            animate={
              reduced
                ? { rotateX: 0 }
                : isSelected
                ? { rotateX: 115, opacity: 0 }
                : isHovered
                ? { rotateX: 18 }
                : { rotateX: [26, 10, 22, 8, 26] }
            }
            transition={
              isSelected
                ? { duration: 0.7, ease: [0.22, 1, 0.36, 1] }
                : isHovered
                ? { duration: 0.4, ease: [0.22, 1, 0.36, 1] }
                : { duration: floatDur + 1.2, repeat: Infinity, ease: 'easeInOut', delay: index * 0.2 + 0.1 }
            }
          />
        </motion.div>
      </motion.button>
    </motion.div>
  )
}
