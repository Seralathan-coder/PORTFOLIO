import { motion } from 'framer-motion'
import { Briefcase, Calendar } from 'lucide-react'
import { PageTransition } from '../components/PageTransition'
import { experiences } from '../data/experience'
import { revealVariants } from '../animations/pageVariants'

export function Experience() {
  return (
    <PageTransition className="page-wrap">
      <div className="container-shell">
        <div style={{ maxWidth: 980 }}>
          <motion.p className="section-kicker" variants={revealVariants} initial="hidden" animate="visible" custom={0}>
            Experience
          </motion.p>
          <motion.h1
            className="editorial-heading"
            style={{ fontSize: 'clamp(52px, 7.5vw, 112px)', marginTop: 22, lineHeight: 0.9 }}
            variants={revealVariants}
            initial="hidden"
            animate="visible"
            custom={1}
          >
            <span style={{ display: 'block' }}>Learning through</span>
            <span style={{ display: 'block' }}><em>building.</em></span>
          </motion.h1>
          <motion.p
            variants={revealVariants}
            initial="hidden"
            animate="visible"
            custom={2}
            style={{ marginTop: 28, fontSize: 16, lineHeight: 1.9, color: '#5f5c56', maxWidth: 640 }}
          >
            Each experience has shaped how I think about software — from writing code to understanding how real products come together.
          </motion.p>
        </div>

        <div className="hairline" style={{ margin: '40px 0 0' }} />

        <div className="exp-layout">
          <div className="exp-timeline">
            {experiences.map((exp, index) => (
              <motion.article
                key={exp.id}
                className="exp-item"
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.75, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="exp-marker-col">
                  <div className="exp-marker">
                    <span className="exp-marker-dot" />
                  </div>
                  {index < experiences.length - 1 && <div className="exp-line" />}
                </div>

                <div className="exp-card">
                  <div className="exp-card-top">
                    <div>
                      <p className="exp-index">0{index + 1}</p>
                      <h2 className="exp-role">{exp.role}</h2>
                      <p className="exp-company">{exp.company}</p>
                    </div>
                    <div className="exp-duration">
                      <Calendar size={14} strokeWidth={1.4} />
                      <span>{exp.duration}</span>
                    </div>
                  </div>

                  <p className="exp-desc">{exp.description}</p>

                  <div className="exp-highlights">
                    {exp.highlights.map((h) => (
                      <div key={h} className="exp-highlight">
                        <span className="exp-highlight-bullet" />
                        <p>{h}</p>
                      </div>
                    ))}
                  </div>

                  <div className="exp-card-footer">
                    <span className="exp-footer-tag">
                      <Briefcase size={13} strokeWidth={1.4} />
                      <span>Internship</span>
                    </span>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>

          <motion.aside
            className="exp-aside"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.7, delay: 0.15 }}
          >
            <p className="section-kicker" style={{ marginBottom: 18 }}>The mindset</p>
            <p style={{ fontFamily: 'var(--serif)', fontSize: 34, lineHeight: 1.2, color: '#141412', letterSpacing: '-0.02em', marginBottom: 20 }}>
              Every project is a chance to learn something <em style={{ fontStyle: 'italic', color: '#4a4a46' }}>new.</em>
            </p>
            <p style={{ fontSize: 14, lineHeight: 1.9, color: '#5f5c56', marginBottom: 28 }}>
              I approach development with curiosity and care — focusing on fundamentals, clean thinking, and building things that genuinely work.
            </p>
            <div style={{ paddingTop: 20, borderTop: '1px solid rgba(20,20,18,0.1)' }}>
              <div className="exp-aside-stat">
                <span className="exp-aside-num">02</span>
                <span className="exp-aside-label">Internship experiences</span>
              </div>
              <div className="exp-aside-stat">
                <span className="exp-aside-num">∞</span>
                <span className="exp-aside-label">Curiosity to keep growing</span>
              </div>
            </div>
          </motion.aside>
        </div>
      </div>

      <style>{`
        .exp-layout {
          display: grid;
          grid-template-columns: minmax(0, 1fr) 320px;
          gap: 56px;
          padding-top: 44px;
          align-items: start;
        }
        .exp-timeline {
          display: flex;
          flex-direction: column;
        }
        .exp-item {
          display: grid;
          grid-template-columns: 40px minmax(0, 1fr);
          gap: 20px;
          align-items: stretch;
        }
        .exp-marker-col {
          display: flex;
          flex-direction: column;
          align-items: center;
        }
        .exp-marker {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          border: 1px solid rgba(20,20,18,0.18);
          background: rgba(255,255,255,0.5);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          position: relative;
          z-index: 2;
        }
        .exp-marker-dot {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: #141412;
          display: block;
        }
        .exp-line {
          width: 1px;
          flex: 1;
          background: linear-gradient(to bottom, rgba(20,20,18,0.2), rgba(20,20,18,0.06));
          margin: 4px 0;
          min-height: 24px;
        }
        .exp-card {
          padding: 28px 30px 28px;
          margin-bottom: 28px;
          background: rgba(255,255,255,0.46);
          border: 1px solid rgba(255,255,255,0.72);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          box-shadow: 0 10px 28px rgba(20,20,18,0.05);
          border-radius: 2px;
        }
        .exp-card-top {
          display: flex;
          justify-content: space-between;
          gap: 24px;
          align-items: flex-start;
          margin-bottom: 20px;
          flex-wrap: wrap;
        }
        .exp-index {
          font-size: 10px;
          font-weight: 600;
          letter-spacing: 0.2em;
          color: #8a857d;
          margin-bottom: 14px;
        }
        .exp-role {
          font-family: var(--serif);
          font-size: clamp(30px, 3.6vw, 44px);
          line-height: 1.05;
          letter-spacing: -0.02em;
          color: #141412;
          margin-bottom: 8px;
        }
        .exp-company {
          font-size: 14px;
          color: #5f5c56;
          letter-spacing: 0.01em;
        }
        .exp-duration {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          font-size: 12px;
          color: #5f5c56;
          padding: 10px 14px;
          border: 1px solid rgba(20,20,18,0.1);
          background: rgba(246,241,234,0.7);
          border-radius: 2px;
          white-space: nowrap;
        }
        .exp-desc {
          font-size: 14px;
          line-height: 1.95;
          color: #5f5c56;
          max-width: 700px;
          margin-bottom: 20px;
        }
        .exp-highlights {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }
        .exp-highlight {
          display: flex;
          gap: 14px;
          align-items: flex-start;
        }
        .exp-highlight-bullet {
          width: 5px;
          height: 5px;
          border-radius: 50%;
          background: #8a857d;
          flex-shrink: 0;
          margin-top: 9px;
        }
        .exp-highlight p {
          font-size: 13px;
          line-height: 1.85;
          color: #5f5c56;
        }
        .exp-card-footer {
          margin-top: 22px;
          padding-top: 18px;
          border-top: 1px solid rgba(20,20,18,0.08);
        }
        .exp-footer-tag {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          font-size: 11px;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: #7a7670;
        }
        .exp-aside {
          position: sticky;
          top: 110px;
          padding: 28px 0;
        }
        .exp-aside-stat {
          display: flex;
          align-items: baseline;
          gap: 14px;
          padding: 14px 0;
          border-bottom: 1px solid rgba(20,20,18,0.08);
        }
        .exp-aside-num {
          font-family: var(--serif);
          font-size: 32px;
          color: #141412;
          line-height: 1;
          min-width: 48px;
        }
        .exp-aside-label {
          font-size: 13px;
          line-height: 1.7;
          color: #5f5c56;
        }
        @media (max-width: 1000px) {
          .exp-layout { grid-template-columns: 1fr; gap: 20px; }
          .exp-aside { position: static; padding-top: 10px; max-width: 520px; }
        }
        @media (max-width: 640px) {
          .exp-item { grid-template-columns: 28px minmax(0, 1fr); gap: 14px; }
          .exp-marker { width: 28px; height: 28px; }
          .exp-card { padding: 22px 20px; }
        }
      `}</style>
    </PageTransition>
  )
}
