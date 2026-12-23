import { Component, Suspense, lazy, useEffect, useState, type ReactNode } from 'react'
import { Download } from 'lucide-react'
import { personalInfo } from '../data/personalInfo'
import { IdCardFallback } from './IdCardFallback'
import { ElasticText } from './ElasticText'
import { ScatterText } from './ScatterText'

const IdCard3D = lazy(() =>
  import('./IdCard3D').then((mod) => ({ default: mod.IdCard3D }))
)

class WebGLErrorBoundary extends Component<
  { fallback: ReactNode; children: ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  render() {
    if (this.state.hasError) return this.props.fallback
    return this.props.children
  }
}

function canUse3D(): boolean {
  if (typeof window === 'undefined') return false
  if (window.innerWidth < 768) return false
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false
  try {
    const canvas = document.createElement('canvas')
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl2') || canvas.getContext('webgl'))
    )
  } catch {
    return false
  }
}

type Props = {
  reduced: boolean
  introDone: boolean
  onIntroDone: () => void
}

export function HeroSection({ reduced, introDone, onIntroDone }: Props) {
  const [use3D, setUse3D] = useState<boolean>(() => canUse3D())
  const [heroGo, setHeroGo] = useState(introDone)
  const [hint, setHint] = useState(introDone ? '' : 'INTERACT WITH MY ID CARD')
  const [skipSignal, setSkipSignal] = useState(introDone ? 1 : 0)

  useEffect(() => {
    if (introDone) {
      document.documentElement.classList.remove('intro-locked')
      document.body.classList.add('intro-done')
      setHeroGo(true)
      setHint('')
      setSkipSignal((n) => (n === 0 ? 1 : n))
    } else {
      document.documentElement.classList.add('intro-locked')
      document.body.classList.remove('intro-done')
    }
    return () => {
      document.documentElement.classList.remove('intro-locked')
    }
  }, [introDone])

  const handleRevealHero = () => {
    setHeroGo(true)
  }

  const handleComplete = () => {
    setHeroGo(true)
    setHint('')
    onIntroDone()
  }

  const handleSkip = () => {
    setSkipSignal((n) => n + 1)
    setHeroGo(true)
    setHint('')
    onIntroDone()
  }

  const fallbackCard = (
    <IdCardFallback
      reduced={reduced}
      skipSignal={skipSignal}
      onHintChange={setHint}
      onRevealHero={handleRevealHero}
      onComplete={handleComplete}
    />
  )

  return (
    <header
      id="hero"
      className={`ud-hero${heroGo ? ' go' : ''}${introDone ? '' : ' locked'}`}
    >
      {/* Massive background condensed typography */}
      <div className="ud-hero-backdrop-word" aria-hidden="true">
        <span>DEVELOPER</span>
      </div>

      {/* Controls */}
      {!reduced && (
        <button
          className="ud-pill ud-mode-toggle"
          type="button"
          onClick={() => setUse3D((v) => !v)}
          aria-label={use3D ? 'Switch to lightweight 2D/CSS card' : 'Switch to 3D WebGL card'}
        >
          {use3D ? '3D Mode' : 'Lite Mode'}
        </button>
      )}
      <button className="ud-pill ud-skip" type="button" onClick={handleSkip}>
        Skip intro
      </button>

      <div className="ud-hint" aria-live="polite">
        {hint}
      </div>

      {/* ID Card Experience */}
      {use3D ? (
        <div className={`ud-r3f-layer${introDone ? '' : ' interactive'}`}>
          <WebGLErrorBoundary fallback={fallbackCard}>
            <Suspense fallback={fallbackCard}>
              <IdCard3D
                skipSignal={skipSignal}
                onHintChange={setHint}
                onRevealHero={handleRevealHero}
                onComplete={handleComplete}
                onWebglError={() => setUse3D(false)}
              />
            </Suspense>
          </WebGLErrorBoundary>
        </div>
      ) : (
        fallbackCard
      )}

      {/* Masked Hero Typography */}
      <div className="ud-hero-text">
        <h1 style={{ margin: 0 }}>
          <span className="mk ud-hi font-d">
            <span style={{ '--d': '0.08s' } as React.CSSProperties}>Hello, I&apos;m</span>
          </span>
          <span className="mk ud-nm">
            <span style={{ '--d': '0.22s' } as React.CSSProperties}>
              <span className="ud-nm-mask">
                <span className="ud-nm-rule top" aria-hidden="true" />
                <span className="ud-nm-text">
                  <ElasticText text={personalInfo.name} reduced={reduced} stretchScale={0.28} />
                </span>
                <span className="ud-nm-rule bottom" aria-hidden="true" />
              </span>
            </span>
          </span>
          <span className={`mk ud-rl font-d${heroGo ? ' scatter-ready' : ''}`}>
            <span style={{ '--d': '0.4s' } as React.CSSProperties}>
              <ScatterText text={personalInfo.title} reduced={reduced} />
            </span>
          </span>
        </h1>
        <p className="ud-hero-desc">{personalInfo.intro}</p>
        <div className="ud-btns">
          <a className="ud-btn" href="#work">
            Explore my work
          </a>
          <a
            className="ud-btn outline"
            href={personalInfo.resumePath}
            download={personalInfo.resumeFilename}
          >
            <Download size={16} /> Download Resume
          </a>
          <a className="ud-btn outline" href="#about">
            About me
          </a>
          <a className="ud-btn outline" href="#contact">
            Contact me
          </a>
        </div>
      </div>
    </header>
  )
}
