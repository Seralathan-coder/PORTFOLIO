import { motion, useMotionValue, useSpring } from 'framer-motion'
import { ArrowDown, ArrowRight, Download } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { personalInfo } from '../data/personalInfo'
import { Portrait } from './Portrait'
import { FloatingCards, cardDefs } from './FloatingCards'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { LiquidButton } from '@/components/ui/liquid-glass-button'
import DiscCascadeCarousel from '@/components/ui/disc-cascade-carousel'

const bgDiscs = [
  { title: 'Java', pattern: 'sunburst' as const, palette: ['#1b1d1f', '#c9a86c', '#f2ece3'] as [string, string, string], credits: [{ label: 'Stack', value: 'Backend' }] },
  { title: 'React', pattern: 'rings' as const, palette: ['#f2e3c6', '#2a5d8f', '#d2452b'] as [string, string, string], credits: [{ label: 'Stack', value: 'Frontend' }] },
  { title: 'Spring', pattern: 'horizon' as const, palette: ['#16443f', '#d9e3df', '#f08a5d'] as [string, string, string], credits: [{ label: 'Stack', value: 'Backend' }] },
  { title: 'TypeScript', pattern: 'eclipse' as const, palette: ['#141414', '#e9e4da', '#c8a24a'] as [string, string, string], credits: [{ label: 'Stack', value: 'Language' }] },
  { title: 'AI', pattern: 'mosaic' as const, palette: ['#2d3f7a', '#e8b4c8', '#f4efe6'] as [string, string, string], credits: [{ label: 'Focus', value: 'Agentic' }] },
]

export function Hero() {
  const navigate = useNavigate()
  const reduced = useReducedMotion()

  // Normalized mouse (-0.5..0.5) for parallax/tilt
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const smx = useSpring(mx, { stiffness: 50, damping: 20, mass: 0.5 })
  const smy = useSpring(my, { stiffness: 50, damping: 20, mass: 0.5 })

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect()
    mx.set((e.clientX - r.left) / r.width - 0.5)
    my.set((e.clientY - r.top) / r.height - 0.5)
  }
  const handleMouseLeave = () => {
    mx.set(0)
    my.set(0)
  }

  return (
    <section
      className="hero-section"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        position: 'relative',
        minHeight: '100svh',
        paddingTop: 100,
        paddingBottom: 32,
        overflowX: 'clip',
        overflowY: 'visible',
        display: 'flex',
        alignItems: 'center',
      }}
    >
      {/* Decorative CD background */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          zIndex: 0,
          pointerEvents: 'none',
          opacity: 0.16,
          filter: 'saturate(0.2) blur(0.2px)',
          overflow: 'hidden',
          maskImage: 'radial-gradient(ellipse 70% 75% at 68% 55%, black 30%, transparent 100%)',
          WebkitMaskImage: 'radial-gradient(ellipse 70% 75% at 68% 55%, black 30%, transparent 100%)',
        }}
      >
        <div style={{ position: 'absolute', inset: '-5% -10% -5% 10%', transform: 'scale(1.08)', transformOrigin: 'center right' }}>
        <DiscCascadeCarousel
          items={bgDiscs}
          height="100%"
          brand=""
          nav={[]}
          indexLabel=""
          defaultIndex={2}
          loop
          autoplay={2600}
          details={false}
          reviews={false}
          controls={false}
          hint=""
          frame={false}
          background="transparent"
          color="#1a1a18"
          spin={18}
          sheen={0.35}
          ariaLabel="Decorative disc background"
        />
        </div>
      </div>
      <div className="container-shell hero-grid">
        {/* Left: Copy */}
        <div className="hero-copy">
          <motion.p
            className="section-kicker"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            style={{ marginBottom: 28 }}
          >
            {personalInfo.positioning}
          </motion.p>

          <div style={{ marginBottom: 28 }}>
            <motion.h1
              className="editorial-heading hero-heading"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            >
              <span style={{ display: 'block' }}>Building software.</span>
              <span style={{ display: 'block' }}>
                <em>Creating possibilities.</em>
              </span>
            </motion.h1>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
            style={{
              fontFamily: 'var(--sans)',
              fontSize: 16,
              lineHeight: 1.9,
              color: '#5f5c56',
              maxWidth: 440,
              marginBottom: 36,
            }}
          >
            {personalInfo.intro}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.58, ease: [0.22, 1, 0.36, 1] }}
            style={{ display: 'flex', gap: 16, flexWrap: 'wrap', alignItems: 'center' }}
          >
            <div className="glass-cta-wrap">
              <span className="glass-cta-glow" aria-hidden="true" />
              <LiquidButton
                onClick={() => navigate('/projects')}
                data-cursor="Explore"
                className="glass-cta-btn text-[#141412] font-medium tracking-[0.01em]"
                size="xl"
              >
                <span className="inline-flex items-center gap-3">
                  <span>Explore My Work</span>
                  <ArrowRight size={16} strokeWidth={1.5} />
                </span>
              </LiquidButton>
            </div>
            <a
              className="btn-secondary"
              href={personalInfo.resumePath}
              download="Seralathan-D-Resume.pdf"
              data-cursor="Open"
            >
              <span>Download Resume</span>
              <Download size={16} strokeWidth={1.5} />
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1 }}
            className="hero-meta"
          >
            <div className="hero-meta-item">
              <span className="hero-meta-num">8.11</span>
              <span className="hero-meta-label">CGPA</span>
            </div>
            <div className="hero-meta-divider" />
            <div className="hero-meta-item">
              <span className="hero-meta-num">2027</span>
              <span className="hero-meta-label">Graduation</span>
            </div>
            <div className="hero-meta-divider" />
            <div className="hero-meta-item">
              <span className="hero-meta-num">3</span>
              <span className="hero-meta-label">Projects Built</span>
            </div>
          </motion.div>
        </div>

        {/* Center: Portrait */}
        <motion.div
          className="hero-portrait"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
        >
          <Portrait parallax={!reduced} />
        </motion.div>

        {/* Right side note (desktop) */}
        <motion.div
          className="hero-aside"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, delay: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <div style={{ maxWidth: 220, marginLeft: 'auto' }}>
            <p style={{ fontFamily: 'var(--sans)', fontSize: 10, fontWeight: 600, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#7a7670', marginBottom: 14 }}>
              Based in India
            </p>
            <p style={{ fontFamily: 'var(--serif)', fontSize: 26, lineHeight: 1.25, color: '#3a3a36', letterSpacing: '-0.01em', marginBottom: 18 }}>
              Crafting thoughtful software, one problem at a time.
            </p>
            <div style={{ width: 40, height: 1, background: 'rgba(20,20,18,0.25)', marginBottom: 18 }} />
            <p style={{ fontFamily: 'var(--sans)', fontSize: 12, lineHeight: 1.8, color: '#6a665f' }}>
              B.E. Computer Science &amp; Design<br />
              Anna University
            </p>
          </div>
        </motion.div>

        {/* Floating cards (desktop only) */}
        <div className="hero-cards-desktop">
          <FloatingCards mouseX={smx} mouseY={smy} />
        </div>
      </div>

      {/* Mobile cards */}
      <div className="hero-cards-mobile container-shell">
        <p className="section-kicker" style={{ marginBottom: 20 }}>Explore</p>
        <div className="hero-mobile-cards-grid">
          {cardDefs.map((card, i) => (
            <motion.button
              key={card.id}
              type="button"
              className="hero-mobile-card"
              data-cursor="Explore"
              onClick={() => navigate(card.to)}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 + i * 0.06, ease: [0.22, 1, 0.36, 1] }}
              whileTap={{ scale: 0.98 }}
            >
              <span className="hero-mobile-card-label">{card.label}</span>
              <span className="hero-mobile-card-title">{card.title}</span>
              <span className="hero-mobile-card-desc">{card.description}</span>
              <span className="hero-mobile-card-cta">Explore <ArrowRight size={13} /></span>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Scroll hint */}
      <motion.div
        className="hero-scroll-hint"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.8 }}
        aria-hidden="true"
      >
        <span style={{ fontSize: 10, letterSpacing: '0.22em', textTransform: 'uppercase', color: '#7a7670' }}>Scroll</span>
        <motion.span
          animate={reduced ? {} : { y: [0, 6, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          style={{ display: 'inline-flex', color: '#7a7670' }}
        >
          <ArrowDown size={14} />
        </motion.span>
      </motion.div>

      <style>{`
        .hero-grid {
          position: relative;
          display: grid;
          grid-template-columns: minmax(0, 420px) minmax(0, 1fr) minmax(0, 260px);
          align-items: end;
          gap: 24px;
          min-height: calc(100svh - 140px);
        }
        .hero-copy {
          align-self: center;
          padding: 30px 0 40px;
          position: relative;
          z-index: 25;
          max-width: 480px;
        }
        .hero-heading {
          font-size: clamp(52px, 5.6vw, 92px);
          line-height: 0.92;
        }
        .hero-portrait {
          position: relative;
          align-self: end;
          justify-self: center;
          width: min(460px, 100%);
          height: min(72vh, 700px);
          min-height: 520px;
          z-index: 10;
        }
        .hero-aside {
          align-self: center;
          padding-bottom: 80px;
          z-index: 5;
        }
        .hero-cards-desktop {
          position: absolute;
          inset: -20px -10px -10px -10px;
          z-index: 20;
          pointer-events: none;
        }
        .hero-cards-desktop > * {
          width: 100%;
          height: 100%;
        }
        .hero-cards-mobile {
          display: none;
          position: relative;
          z-index: 25;
          padding-top: 10px;
          padding-bottom: 30px;
        }
        .hero-mobile-cards-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 14px;
        }
        .hero-mobile-card {
          text-align: left;
          padding: 20px 18px;
          background: rgba(255,255,255,0.5);
          border: 1px solid rgba(255,255,255,0.7);
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px);
          box-shadow: 0 10px 28px rgba(20,20,18,0.06);
          border-radius: 2px;
          display: flex;
          flex-direction: column;
          gap: 8px;
          min-height: 150px;
        }
        .hero-mobile-card-label {
          font-size: 9px;
          font-weight: 600;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: #7a7670;
        }
        .hero-mobile-card-title {
          font-family: var(--serif);
          font-size: 28px;
          line-height: 1;
          color: #141412;
          letter-spacing: -0.02em;
        }
        .hero-mobile-card-desc {
          font-size: 12px;
          line-height: 1.7;
          color: #5f5c56;
          margin-top: 2px;
        }
        .hero-mobile-card-cta {
          margin-top: auto;
          padding-top: 10px;
          font-size: 10px;
          font-weight: 600;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: #141412;
          display: inline-flex;
          align-items: center;
          gap: 8px;
        }
        .hero-meta {
          margin-top: 44px;
          display: flex;
          align-items: center;
          gap: 24px;
          flex-wrap: wrap;
        }
        .hero-meta-item {
          display: flex;
          align-items: baseline;
          gap: 10px;
        }
        .hero-meta-num {
          font-family: var(--serif);
          font-size: 28px;
          line-height: 1;
          color: #141412;
          letter-spacing: -0.02em;
        }
        .hero-meta-label {
          font-size: 11px;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: #7a7670;
        }
        .hero-meta-divider {
          width: 1px;
          height: 28px;
          background: rgba(20,20,18,0.14);
          flex-shrink: 0;
        }
        .hero-scroll-hint {
          position: absolute;
          left: 50%;
          bottom: 18px;
          transform: translateX(-50%);
          display: inline-flex;
          flex-direction: column;
          align-items: center;
          gap: 10px;
          z-index: 30;
        }
        .glass-cta-wrap {
          position: relative;
          display: inline-flex;
          border-radius: 999px;
          isolation: isolate;
        }
        .glass-cta-glow {
          position: absolute;
          inset: -3px;
          border-radius: 999px;
          background: conic-gradient(from 0deg, #c9a86c, #7eb6d9, #d9a7c7, #a8d5a2, #f0d48a, #c9a86c);
          filter: blur(10px) saturate(1.1);
          opacity: 0.75;
          z-index: 0;
          animation: glassColorSpin 6s linear infinite;
          transition: opacity 0.3s ease, filter 0.3s ease;
        }
        .glass-cta-wrap:hover .glass-cta-glow {
          opacity: 1;
          filter: blur(14px) saturate(1.3);
        }
        .glass-cta-wrap .glass-cta-btn {
          position: relative;
          z-index: 1;
          border-radius: 999px !important;
          background: rgba(255,255,255,0.28) !important;
          box-shadow: inset 0 1px 0 rgba(255,255,255,0.75), 0 8px 24px rgba(20,20,18,0.08);
        }
        @keyframes glassColorSpin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }

        @media (max-width: 1280px) {
          .floating-cards-layer {
            transform: scale(0.92);
            transform-origin: center 60%;
          }
        }
        @media (max-width: 1180px) {
          .hero-grid {
            grid-template-columns: minmax(0, 340px) minmax(0, 1fr) minmax(0, 180px);
            min-height: auto;
          }
          .hero-aside { display: none; }
          .hero-portrait { height: min(62vh, 560px); min-height: 420px; }
          .floating-cards-layer {
            transform: scale(0.84);
            transform-origin: center 58%;
          }
        }
        @media (max-width: 1020px) {
          .hero-grid {
            grid-template-columns: minmax(0, 320px) minmax(0, 1fr);
            min-height: auto;
          }
          .hero-portrait { height: min(60vh, 520px); min-height: 400px; }
          .floating-cards-layer {
            transform: scale(0.78);
            transform-origin: center 58%;
          }
        }
        @media (max-width: 860px) {
          .hero-section {
            display: block;
            padding-top: 110px;
          }
          .hero-grid {
            grid-template-columns: 1fr;
            gap: 10px;
          }
          .hero-cards-desktop { display: none; }
          .hero-cards-mobile { display: block; }
          .hero-copy {
            max-width: 640px;
            padding: 10px 0 10px;
            order: 1;
          }
          .hero-portrait {
            order: 2;
            width: min(420px, 100%);
            height: min(58vh, 520px);
            min-height: 360px;
            justify-self: center;
            margin: 10px auto 0;
          }
          .hero-heading {
            font-size: clamp(48px, 11vw, 82px);
          }
          .hero-scroll-hint { display: none; }
        }
        @media (max-width: 560px) {
          .hero-mobile-cards-grid {
            grid-template-columns: 1fr;
          }
          .hero-meta {
            gap: 16px;
          }
          .hero-meta-divider { display: none; }
          .hero-copy { padding-bottom: 0; }
        }
      `}</style>
    </section>
  )
}
