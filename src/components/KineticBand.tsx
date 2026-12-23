import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

type KineticWord = {
  label: string
  fontClass: 'font-d' | 'font-s'
  colorClass: 'solid-tan' | 'solid-red'
  subtitle: string
  tag: string
}

const WORDS: KineticWord[] = [
  {
    label: 'BUILDING',
    fontClass: 'font-d',
    colorClass: 'solid-tan',
    subtitle: 'Full-stack systems from APIs to user interfaces',
    tag: 'JAVA · SPRING BOOT · REACT',
  },
  {
    label: 'THINKING',
    fontClass: 'font-s',
    colorClass: 'solid-red',
    subtitle: 'Turning operational problems into clean architecture',
    tag: 'SYSTEM DESIGN · RBAC · DATA FLOW',
  },
  {
    label: 'DEVELOPING',
    fontClass: 'font-d',
    colorClass: 'solid-tan',
    subtitle: 'Real-time, secure software with Java, Spring Boot & React',
    tag: 'WEBSOCKET · JWT · MYSQL',
  },
  {
    label: 'CREATING',
    fontClass: 'font-s',
    colorClass: 'solid-red',
    subtitle: 'Reliable products built for everyday people',
    tag: 'WEB · MOBILE · REST APIS',
  },
]

const ELASTIC_SPRING = {
  type: 'spring' as const,
  stiffness: 340,
  damping: 12,
  mass: 0.72,
}

const CYCLE_MS = 3200

function ElasticLetter({
  char,
  index,
  hoveredIndex,
  onHover,
  onLeave,
  reduced,
}: {
  char: string
  index: number
  hoveredIndex: number | null
  onHover: (idx: number) => void
  onLeave: () => void
  reduced: boolean
}) {
  const distance = hoveredIndex === null ? 99 : Math.abs(hoveredIndex - index)
  const influence = distance === 0 ? 1 : distance === 1 ? 0.58 : distance === 2 ? 0.25 : 0

  const targetScaleY = 1 + influence * 0.44
  const targetScaleX = 1 + influence * 0.16
  const targetY = -influence * 14
  const targetRotate =
    hoveredIndex === null || distance === 0 ? 0 : (index < hoveredIdxOrZero(hoveredIndex) ? -1 : 1) * influence * 5

  return (
    <motion.span
      className="ud-elastic-char"
      onPointerEnter={() => onHover(index)}
      onPointerLeave={onLeave}
      initial={
        reduced
          ? false
          : {
              opacity: 0,
              y: 34,
              scaleX: 0.55,
              scaleY: 1.75,
            }
      }
      animate={{
        opacity: 1,
        y: reduced ? 0 : targetY,
        scaleX: reduced ? 1 : targetScaleX,
        scaleY: reduced ? 1 : targetScaleY,
        rotate: reduced ? 0 : targetRotate,
      }}
      exit={
        reduced
          ? undefined
          : {
              opacity: 0,
              y: -26,
              scaleX: 1.32,
              scaleY: 0.48,
              transition: { duration: 0.22, delay: index * 0.015 },
            }
      }
      transition={{
        ...ELASTIC_SPRING,
        delay: hoveredIndex !== null ? 0 : index * 0.032,
      }}
    >
      {char}
    </motion.span>
  )
}

function hoveredIdxOrZero(v: number | null): number {
  return v ?? 0
}

export function KineticBand({ reduced }: { reduced: boolean }) {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const [hoveredChar, setHoveredChar] = useState<number | null>(null)

  useEffect(() => {
    if (reduced || paused) return
    const timer = window.setInterval(() => {
      setHoveredChar(null)
      setIndex((prev) => (prev + 1) % WORDS.length)
    }, CYCLE_MS)
    return () => window.clearInterval(timer)
  }, [reduced, paused])

  const active = WORDS[index]

  const selectWord = (nextIdx: number) => {
    setHoveredChar(null)
    setIndex(nextIdx)
  }

  const marqueeText = 'BUILDING  •  THINKING  •  DEVELOPING  •  CREATING  •  '

  return (
    <section
      className="ud-kinetic-band"
      aria-label="Core engineering focus"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => {
        setPaused(false)
        setHoveredChar(null)
      }}
    >
      {/* Subtle atmospheric dual running rails in the background */}
      {!reduced && (
        <>
          <div className="ud-marquee-rail top" aria-hidden="true">
            <div className="ud-marquee-track left">
              <span>{marqueeText.repeat(4)}</span>
              <span>{marqueeText.repeat(4)}</span>
            </div>
          </div>
          <div className="ud-marquee-rail bottom" aria-hidden="true">
            <div className="ud-marquee-track right">
              <span>{marqueeText.repeat(4)}</span>
              <span>{marqueeText.repeat(4)}</span>
            </div>
          </div>
        </>
      )}

      {/* Subtle volumetric crimson storm glow behind the active word */}
      <div className="ud-kinetic-glow" aria-hidden="true" />

      <div className="ud-kinetic-inner">
        <div className="ud-kinetic-top-row">
          <div className="ud-kinetic-pills" role="tablist" aria-label="Animated focus words">
            {WORDS.map((word, i) => {
              const isSelected = i === index
              return (
                <button
                  key={word.label}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  className={`ud-kinetic-pill${isSelected ? ' active' : ''}`}
                  onClick={() => selectWord(i)}
                >
                  {word.label}
                </button>
              )
            })}
          </div>
        </div>

        {/* Centerpiece Elastic Lettering word */}
        <div
          className="ud-kinetic-stage"
          aria-live="polite"
          onClick={() => selectWord((index + 1) % WORDS.length)}
          title="Hover letters to stretch • Click to cycle"
        >
          <span className="ud-kinetic-sizer font-d" aria-hidden="true">
            DEVELOPING
          </span>

          <AnimatePresence mode="wait">
            <motion.span
              key={active.label}
              className={`ud-kinetic-word ud-elastic-word ${active.fontClass} ${active.colorClass}`}
              aria-label={active.label}
              initial={{ opacity: 1 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, transition: { duration: 0.2 } }}
            >
              {active.label.split('').map((char, charIdx) => (
                <ElasticLetter
                  key={`${active.label}-${charIdx}`}
                  char={char}
                  index={charIdx}
                  hoveredIndex={hoveredChar}
                  onHover={setHoveredChar}
                  onLeave={() => setHoveredChar(null)}
                  reduced={reduced}
                />
              ))}
            </motion.span>
          </AnimatePresence>
        </div>

        {/* Live cycle progress bar */}
        <div className="ud-kinetic-progress" aria-hidden="true">
          {!reduced && !paused && (
            <motion.div
              key={`${active.label}-bar`}
              className="ud-kinetic-progress-fill"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: CYCLE_MS / 1000, ease: 'linear' }}
            />
          )}
        </div>

        <p className="ud-kinetic-sub">{active.subtitle}</p>
        <div className="ud-kinetic-tag">{active.tag}</div>
      </div>
    </section>
  )
}
