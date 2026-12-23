import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { PageTransition } from '../components/PageTransition'
import { personalInfo } from '../data/personalInfo'
import { revealVariants, staggerContainer } from '../animations/pageVariants'

const interests = [
  {
    title: 'Backend Engineering',
    text: 'Designing reliable server-side systems, REST APIs, and data-driven application logic.',
  },
  {
    title: 'Full-Stack Applications',
    text: 'Connecting thoughtful interfaces with robust backends to build complete products.',
  },
  {
    title: 'Intelligent Technologies',
    text: 'Exploring Agentic AI and LLM-powered experiences that make software more helpful.',
  },
  {
    title: 'Practical Problem Solving',
    text: 'Turning real-world needs into clean, functional, and maintainable solutions.',
  },
]

export function About() {
  return (
    <PageTransition className="page-wrap">
      <div className="container-shell">
        {/* Header */}
        <div className="about-hero">
          <motion.p className="section-kicker" variants={revealVariants} initial="hidden" animate="visible" custom={0}>
            About
          </motion.p>
          <motion.h1
            className="editorial-heading about-heading"
            variants={revealVariants}
            initial="hidden"
            animate="visible"
            custom={1}
          >
            <span style={{ display: 'block' }}>Curious mind.</span>
            <span style={{ display: 'block' }}><em>Practical builder.</em></span>
          </motion.h1>
        </div>

        <div className="hairline" style={{ margin: '28px 0 0' }} />

        {/* Intro + portrait block */}
        <div className="about-intro-grid">
          <motion.div
            className="about-intro-left"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="about-lead">{personalInfo.aboutPageIntro}</p>
            <p className="about-body">{personalInfo.aboutPageBody}</p>
            <p className="about-body" style={{ marginTop: 18 }}>
              {personalInfo.aboutBody}
            </p>

            <div style={{ marginTop: 32, display: 'flex', gap: 20, flexWrap: 'wrap' }}>
              <a className="btn-secondary" href={personalInfo.github} target="_blank" rel="noreferrer noopener" data-cursor="Open">
                <span>GitHub</span>
                <ArrowUpRight size={15} strokeWidth={1.5} />
              </a>
              <a className="btn-secondary" href={personalInfo.linkedin} target="_blank" rel="noreferrer noopener" data-cursor="Open">
                <span>LinkedIn</span>
                <ArrowUpRight size={15} strokeWidth={1.5} />
              </a>
            </div>
          </motion.div>

          <motion.div
            className="about-portrait-col"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="about-portrait-frame">
              <img
                src="/portrait.jpg"
                alt="Seralathan D"
                onError={(e) => {
                  const el = e.currentTarget
                  el.style.display = 'none'
                  const parent = el.parentElement
                  if (parent) {
                    parent.classList.add('about-portrait-fallback')
                  }
                }}
                style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center 18%', filter: 'grayscale(100%) contrast(1.06)' }}
              />
              <div className="about-portrait-placeholder">
                <span style={{ fontFamily: 'var(--serif)', fontSize: 72, color: '#b8b1a7', lineHeight: 1 }}>SD</span>
                <span style={{ fontSize: 10, letterSpacing: '0.22em', textTransform: 'uppercase', color: '#8a857d', marginTop: 12 }}>Add portrait.jpg to /public</span>
              </div>
            </div>
            <div className="about-portrait-caption">
              <span>Seralathan D</span>
              <span style={{ color: '#8a857d' }}>Software Developer</span>
            </div>
          </motion.div>
        </div>

        {/* Details */}
        <div className="about-details-grid">
          <motion.div
            className="about-detail-block"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.7 }}
          >
            <p className="about-detail-label">Name</p>
            <p className="about-detail-value">{personalInfo.name}</p>
          </motion.div>
          <motion.div
            className="about-detail-block"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.7, delay: 0.05 }}
          >
            <p className="about-detail-label">Degree</p>
            <p className="about-detail-value">{personalInfo.education.degree}</p>
          </motion.div>
          <motion.div
            className="about-detail-block"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <p className="about-detail-label">University</p>
            <p className="about-detail-value">{personalInfo.education.university}</p>
          </motion.div>
          <motion.div
            className="about-detail-block"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.7, delay: 0.15 }}
          >
            <p className="about-detail-label">Graduation</p>
            <p className="about-detail-value">{personalInfo.education.graduation}</p>
          </motion.div>
          <motion.div
            className="about-detail-block"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <p className="about-detail-label">CGPA</p>
            <p className="about-detail-value">{personalInfo.education.cgpa}</p>
          </motion.div>
        </div>

        {/* Interests */}
        <div style={{ marginTop: 72 }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.7 }}
            style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: 24, flexWrap: 'wrap', marginBottom: 28 }}
          >
            <div>
              <p className="section-kicker" style={{ marginBottom: 16 }}>What drives me</p>
              <h2 className="editorial-heading" style={{ fontSize: 'clamp(36px, 5vw, 64px)' }}>
                Built on <em>curiosity.</em>
              </h2>
            </div>
            <p style={{ maxWidth: 380, fontSize: 14, lineHeight: 1.9, color: '#5f5c56' }}>
              I care about building software that works well, feels thoughtful, and solves something real.
            </p>
          </motion.div>

          <motion.div
            className="about-interests-grid"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
          >
            {interests.map((item, i) => (
              <motion.div key={item.title} className="about-interest-card" variants={revealVariants} custom={i}>
                <span className="about-interest-index">0{i + 1}</span>
                <h3 className="about-interest-title">{item.title}</h3>
                <p className="about-interest-text">{item.text}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      <style>{`
        .about-hero {
          padding-top: 18px;
          max-width: 980px;
        }
        .about-heading {
          font-size: clamp(52px, 7.5vw, 112px);
          margin-top: 22px;
          line-height: 0.9;
        }
        .about-intro-grid {
          display: grid;
          grid-template-columns: minmax(0, 1.1fr) minmax(0, 0.7fr);
          gap: 64px;
          padding: 48px 0 0;
          align-items: start;
        }
        .about-lead {
          font-family: var(--serif);
          font-size: clamp(28px, 3.2vw, 42px);
          line-height: 1.25;
          letter-spacing: -0.02em;
          color: #141412;
          margin-bottom: 28px;
          max-width: 720px;
        }
        .about-body {
          font-size: 15px;
          line-height: 2;
          color: #5f5c56;
          max-width: 680px;
        }
        .about-portrait-col {
          width: 100%;
        }
        .about-portrait-frame {
          width: 100%;
          aspect-ratio: 4 / 5;
          background: linear-gradient(180deg, #d8d2c9, #c9c2b8);
          overflow: hidden;
          position: relative;
          border: 1px solid rgba(20,20,18,0.08);
        }
        .about-portrait-placeholder {
          position: absolute;
          inset: 0;
          display: none;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          background: linear-gradient(180deg, #d8d2c9, #beb7ac);
        }
        .about-portrait-fallback .about-portrait-placeholder {
          display: flex;
        }
        .about-portrait-caption {
          margin-top: 14px;
          display: flex;
          justify-content: space-between;
          gap: 16px;
          font-size: 12px;
          color: #5f5c56;
          letter-spacing: 0.01em;
        }
        .about-details-grid {
          margin-top: 56px;
          padding-top: 28px;
          border-top: 1px solid rgba(20,20,18,0.1);
          display: grid;
          grid-template-columns: repeat(5, minmax(0, 1fr));
          gap: 28px;
        }
        .about-detail-label {
          font-size: 10px;
          font-weight: 600;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: #7a7670;
          margin-bottom: 10px;
        }
        .about-detail-value {
          font-size: 15px;
          line-height: 1.7;
          color: #141412;
          font-family: var(--sans);
        }
        .about-interests-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 0;
          border-top: 1px solid rgba(20,20,18,0.1);
        }
        .about-interest-card {
          padding: 28px 28px 32px 0;
          margin-right: 28px;
          border-bottom: 1px solid rgba(20,20,18,0.1);
          min-height: 220px;
        }
        .about-interest-index {
          display: block;
          font-size: 10px;
          font-weight: 600;
          letter-spacing: 0.18em;
          color: #8a857d;
          margin-bottom: 28px;
        }
        .about-interest-title {
          font-family: var(--serif);
          font-size: 30px;
          line-height: 1.1;
          color: #141412;
          letter-spacing: -0.02em;
          margin-bottom: 14px;
        }
        .about-interest-text {
          font-size: 13px;
          line-height: 1.85;
          color: #5f5c56;
          max-width: 260px;
        }
        @media (max-width: 1100px) {
          .about-details-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); }
          .about-interests-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
        }
        @media (max-width: 860px) {
          .about-intro-grid { grid-template-columns: 1fr; gap: 36px; }
          .about-portrait-col { max-width: 480px; }
        }
        @media (max-width: 640px) {
          .about-details-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 22px; }
          .about-interests-grid { grid-template-columns: 1fr; }
          .about-interest-card { margin-right: 0; padding-right: 0; min-height: auto; }
        }
      `}</style>
    </PageTransition>
  )
}
