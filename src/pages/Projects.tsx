import { useState } from 'react'
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { ArrowUpRight, ArrowRight, ChevronDown } from 'lucide-react'

function GitHubIcon({ size = 15 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
    </svg>
  )
}
import { Link } from 'react-router-dom'
import { PageTransition } from '../components/PageTransition'
import { projects } from '../data/projects'
import { revealVariants } from '../animations/pageVariants'

const previewMap: Record<string, string> = {
  'seroz-ai': '/projects/seroz-ai.svg',
  'college-bus-tracking': '/projects/bus-tracking.svg',
  'workflow-engine': '/projects/workflow-engine.svg',
  'internal-mail-system': '/projects/internal-mail.svg',
}

export function Projects() {
  return (
    <PageTransition className="page-wrap">
      <div className="container-shell">
        <div style={{ maxWidth: 980 }}>
          <motion.p className="section-kicker" variants={revealVariants} initial="hidden" animate="visible" custom={0}>
            Projects
          </motion.p>
          <motion.h1
            className="editorial-heading"
            style={{ fontSize: 'clamp(52px, 7.5vw, 112px)', marginTop: 22, lineHeight: 0.9 }}
            variants={revealVariants}
            initial="hidden"
            animate="visible"
            custom={1}
          >
            <span style={{ display: 'block' }}>Selected work.</span>
            <span style={{ display: 'block' }}><em>Built with purpose.</em></span>
          </motion.h1>
          <motion.p
            variants={revealVariants}
            initial="hidden"
            animate="visible"
            custom={2}
            style={{ marginTop: 28, fontSize: 16, lineHeight: 1.9, color: '#5f5c56', maxWidth: 640 }}
          >
            A collection of applications and explorations that reflect how I approach software — practical, thoughtful, and always learning.
          </motion.p>
        </div>

        <div className="hairline" style={{ margin: '40px 0 0' }} />

        <div className="projects-list">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} preview={previewMap[project.id]} />
          ))}
        </div>
      </div>

      <style>{`
        .projects-list {
          display: flex;
          flex-direction: column;
        }
        .project-card {
          display: grid;
          grid-template-columns: minmax(0, 1.05fr) minmax(0, 0.95fr);
          gap: 40px;
          padding: 40px 0;
          border-bottom: 1px solid rgba(20,20,18,0.1);
          align-items: start;
        }
        .project-card:nth-child(even) .project-media {
          order: 2;
        }
        .project-card:nth-child(even) .project-body {
          order: 1;
        }
        .project-media {
          position: relative;
          overflow: hidden;
          border-radius: 2px;
          background: #ddd6cb;
          border: 1px solid rgba(20,20,18,0.08);
          aspect-ratio: 4 / 3;
          transform-style: preserve-3d;
          will-change: transform;
        }
        .project-media img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          filter: saturate(0.2) contrast(1.02) brightness(0.98);
          transition: transform 0.7s cubic-bezier(0.22, 1, 0.36, 1), filter 0.7s ease;
        }
        .project-media:hover img {
          transform: scale(1.03);
          filter: saturate(0.45) contrast(1.02) brightness(1);
        }
        .project-media-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(to top, rgba(20,20,18,0.18) 0%, rgba(20,20,18,0.0) 45%);
          pointer-events: none;
        }
        .project-media-tag {
          position: absolute;
          top: 18px;
          left: 18px;
          z-index: 2;
          padding: 9px 12px;
          background: rgba(246,241,234,0.88);
          backdrop-filter: blur(8px);
          -webkit-backdrop-filter: blur(8px);
          border: 1px solid rgba(255,255,255,0.6);
          font-size: 9px;
          font-weight: 600;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: #141412;
        }
        .project-body {
          padding: 10px 0;
        }
        .project-index {
          font-size: 10px;
          font-weight: 600;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: #7a7670;
          margin-bottom: 18px;
          display: block;
        }
        .project-title {
          font-family: var(--serif);
          font-size: clamp(34px, 4vw, 56px);
          line-height: 1.02;
          letter-spacing: -0.03em;
          color: #141412;
          margin-bottom: 18px;
          max-width: 620px;
        }
        .project-desc {
          font-size: 14px;
          line-height: 1.95;
          color: #5f5c56;
          max-width: 560px;
          margin-bottom: 22px;
        }
        .project-tech {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          margin-bottom: 28px;
        }
        .project-tech-badge {
          display: inline-flex;
          padding: 8px 12px;
          font-size: 11px;
          color: #3f3d39;
          background: rgba(255,255,255,0.55);
          border: 1px solid rgba(20,20,18,0.09);
          border-radius: 1px;
          letter-spacing: 0.01em;
        }
        .project-actions {
          display: flex;
          align-items: center;
          gap: 14px;
          flex-wrap: wrap;
        }
        .project-btn {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          padding: 13px 20px;
          font-size: 12px;
          font-weight: 500;
          letter-spacing: 0.02em;
          border-radius: 2px;
          border: 1px solid rgba(20,20,18,0.22);
          color: #141412;
          background: transparent;
          transition: transform 0.3s ease, background-color 0.3s ease, border-color 0.3s ease;
        }
        .project-btn:hover {
          transform: translateY(-2px);
          background: rgba(20,20,18,0.03);
          border-color: rgba(20,20,18,0.5);
        }
        .project-btn.primary {
          background: #141412;
          color: #f6f1ea;
          border-color: #141412;
        }
        .project-btn.primary:hover {
          background: #2a2a26;
        }
        .project-details {
          margin-top: 24px;
          padding-top: 20px;
          border-top: 1px solid rgba(20,20,18,0.1);
        }
        .project-details p {
          font-size: 14px;
          line-height: 1.9;
          color: #5f5c56;
          max-width: 560px;
        }
        .project-detail-link {
          margin-top: 16px;
          display: inline-flex;
          align-items: center;
          gap: 10px;
          font-size: 12px;
          font-weight: 600;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: #141412;
          border-bottom: 1px solid rgba(20,20,18,0.3);
          padding-bottom: 4px;
        }
        @media (max-width: 980px) {
          .project-card,
          .project-card:nth-child(even) {
            grid-template-columns: 1fr;
            gap: 22px;
          }
          .project-card:nth-child(even) .project-media,
          .project-card:nth-child(even) .project-body {
            order: initial;
          }
        }
        @media (max-width: 640px) {
          .project-card { padding: 30px 0; }
          .project-actions { flex-direction: column; align-items: flex-start; }
          .project-btn { width: 100%; justify-content: center; }
        }
      `}</style>
    </PageTransition>
  )
}

function ProjectCard({
  project,
  index,
  preview,
}: {
  project: (typeof projects)[number]
  index: number
  preview: string
}) {
  const [open, setOpen] = useState(false)
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const rX = useSpring(useTransform(my, [-0.5, 0.5], [5, -5]), { stiffness: 120, damping: 16 })
  const rY = useSpring(useTransform(mx, [-0.5, 0.5], [-5, 5]), { stiffness: 120, damping: 16 })

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect()
    mx.set((e.clientX - r.left) / r.width - 0.5)
    my.set((e.clientY - r.top) / r.height - 0.5)
  }
  const onLeave = () => { mx.set(0); my.set(0) }

  return (
    <motion.article
      className="project-card"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.75, delay: index * 0.05, ease: [0.22, 1, 0.36, 1] }}
    >
      <motion.div
        className="project-media"
        style={{ rotateX: rX, rotateY: rY }}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        data-cursor="View"
      >
        <span className="project-media-tag">{project.shortName}</span>
        <img src={preview} alt={`${project.name} preview`} loading="lazy" />
        <div className="project-media-overlay" />
      </motion.div>

      <div className="project-body">
        <span className="project-index">0{index + 1} / {project.featured ? 'Featured' : 'Project'}</span>
        <h2 className="project-title">{project.name}</h2>
        <p className="project-desc">{project.description}</p>

        <div className="project-tech">
          {project.technologies.map((t) => (
            <span key={t} className="project-tech-badge">{t}</span>
          ))}
        </div>

        <div className="project-actions">
          {project.github && (
            <a className="project-btn" href={project.github} target="_blank" rel="noreferrer noopener" data-cursor="Open">
              <GitHubIcon size={15} />
              <span>GitHub</span>
            </a>
          )}
          {project.live && (
            <a className="project-btn" href={project.live} target="_blank" rel="noreferrer noopener" data-cursor="Open">
              <ArrowUpRight size={15} strokeWidth={1.5} />
              <span>Live Demo</span>
            </a>
          )}
          <button
            type="button"
            className="project-btn primary"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            data-cursor="View"
          >
            <span>{open ? 'Hide Details' : 'View Details'}</span>
            <motion.span animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.25 }} style={{ display: 'inline-flex' }}>
              <ChevronDown size={15} strokeWidth={1.5} />
            </motion.span>
          </button>
        </div>

        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              className="project-details"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              style={{ overflow: 'hidden' }}
            >
              <p>{project.longDescription || project.description}</p>
              {project.slug === 'seroz-ai' && (
                <Link to="/projects/seroz-ai" className="project-detail-link" data-cursor="Explore">
                  <span>View full case study</span>
                  <ArrowRight size={14} />
                </Link>
              )}
              {project.github && (
                <p style={{ marginTop: 14, fontSize: 12, color: '#7a7670', lineHeight: 1.7 }}>
                  Source and updates are available on GitHub.
                </p>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.article>
  )
}
