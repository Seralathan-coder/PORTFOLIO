import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { Code2, Server, Layout, Database, Wrench, Sparkles } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { PageTransition } from '../components/PageTransition'
import { skillCategories } from '../data/skills'
import { revealVariants } from '../animations/pageVariants'

const icons: Record<string, LucideIcon> = {
  Programming: Code2,
  Backend: Server,
  Frontend: Layout,
  Database: Database,
  'Development Tools': Wrench,
  'Emerging Technologies': Sparkles,
}

export function Skills() {
  return (
    <PageTransition className="page-wrap">
      <div className="container-shell">
        <div style={{ maxWidth: 980 }}>
          <motion.p className="section-kicker" variants={revealVariants} initial="hidden" animate="visible" custom={0}>
            Skills
          </motion.p>
          <motion.h1
            className="editorial-heading"
            style={{ fontSize: 'clamp(52px, 7.5vw, 112px)', marginTop: 22, lineHeight: 0.9 }}
            variants={revealVariants}
            initial="hidden"
            animate="visible"
            custom={1}
          >
            <span style={{ display: 'block' }}>Engineering ideas</span>
            <span style={{ display: 'block' }}>into <em>reality.</em></span>
          </motion.h1>
          <motion.p
            variants={revealVariants}
            initial="hidden"
            animate="visible"
            custom={2}
            style={{ marginTop: 28, fontSize: 16, lineHeight: 1.9, color: '#5f5c56', maxWidth: 620 }}
          >
            A practical toolkit shaped by building real projects — from backend systems and APIs to interactive frontends and emerging AI workflows.
          </motion.p>
        </div>

        <div className="hairline" style={{ margin: '40px 0 0' }} />

        <div className="skills-grid">
          {skillCategories.map((cat, i) => (
            <SkillCard key={cat.name} category={cat.name} description={cat.description} skills={cat.skills} index={i} Icon={icons[cat.name] || Code2} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.7 }}
          className="skills-bottom-note"
        >
          <p className="section-kicker" style={{ marginBottom: 14 }}>Always learning</p>
          <p style={{ fontFamily: 'var(--serif)', fontSize: 'clamp(28px, 3.5vw, 44px)', lineHeight: 1.2, color: '#141412', letterSpacing: '-0.02em', maxWidth: 820 }}>
            I believe strong software comes from fundamentals, curiosity, and the habit of building.
          </p>
        </motion.div>
      </div>

      <style>{`
        .skills-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 20px;
          padding-top: 40px;
        }
        .skill-card {
          position: relative;
          padding: 30px 28px 28px;
          background: rgba(255,255,255,0.46);
          border: 1px solid rgba(255,255,255,0.72);
          backdrop-filter: blur(14px);
          -webkit-backdrop-filter: blur(14px);
          box-shadow: 0 10px 30px rgba(20,20,18,0.05);
          border-radius: 2px;
          min-height: 260px;
          transform-style: preserve-3d;
          transition: box-shadow 0.35s ease, border-color 0.35s ease;
          overflow: hidden;
        }
        .skill-card:hover {
          box-shadow: 0 20px 50px rgba(20,20,18,0.1);
          border-color: rgba(20,20,18,0.12);
        }
        .skill-card-top {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          gap: 16px;
          margin-bottom: 26px;
        }
        .skill-icon-wrap {
          width: 44px;
          height: 44px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          border: 1px solid rgba(20,20,18,0.1);
          background: rgba(246,241,234,0.7);
          color: #141412;
          border-radius: 2px;
          flex-shrink: 0;
        }
        .skill-index {
          font-size: 10px;
          font-weight: 600;
          letter-spacing: 0.18em;
          color: #8a857d;
          text-transform: uppercase;
        }
        .skill-cat-name {
          font-family: var(--serif);
          font-size: 34px;
          line-height: 1;
          letter-spacing: -0.02em;
          color: #141412;
          margin-bottom: 10px;
        }
        .skill-cat-desc {
          font-size: 13px;
          line-height: 1.8;
          color: #5f5c56;
          max-width: 300px;
          margin-bottom: 22px;
          min-height: 46px;
        }
        .skill-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
        }
        .skill-tag {
          display: inline-flex;
          align-items: center;
          padding: 9px 14px;
          font-size: 12px;
          color: #2f2e2a;
          background: rgba(246,241,234,0.85);
          border: 1px solid rgba(20,20,18,0.08);
          border-radius: 1px;
          letter-spacing: 0.01em;
          transition: transform 0.25s ease, background-color 0.25s ease, border-color 0.25s ease;
        }
        .skill-card:hover .skill-tag {
          border-color: rgba(20,20,18,0.14);
        }
        .skill-tag:hover {
          transform: translateY(-2px);
          background: #fff;
        }
        .skills-bottom-note {
          margin-top: 56px;
          padding: 34px 0 0;
          border-top: 1px solid rgba(20,20,18,0.1);
        }
        @media (max-width: 1100px) {
          .skills-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
        }
        @media (max-width: 680px) {
          .skills-grid { grid-template-columns: 1fr; }
          .skill-card { min-height: auto; }
          .skill-cat-desc { min-height: auto; }
        }
      `}</style>
    </PageTransition>
  )
}

function SkillCard({
  category,
  description,
  skills,
  index,
  Icon,
}: {
  category: string
  description: string
  skills: string[]
  index: number
  Icon: LucideIcon
}) {
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const rX = useSpring(useTransform(my, [-0.5, 0.5], [6, -6]), { stiffness: 120, damping: 14 })
  const rY = useSpring(useTransform(mx, [-0.5, 0.5], [-6, 6]), { stiffness: 120, damping: 14 })

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect()
    mx.set((e.clientX - r.left) / r.width - 0.5)
    my.set((e.clientY - r.top) / r.height - 0.5)
  }
  const onLeave = () => { mx.set(0); my.set(0) }

  return (
    <motion.div
      className="skill-card"
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.7, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
      style={{ rotateX: rX, rotateY: rY, perspective: 800 }}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
    >
      <div className="skill-card-top">
        <div className="skill-icon-wrap">
          <Icon size={20} strokeWidth={1.4} />
        </div>
        <span className="skill-index">0{index + 1}</span>
      </div>
      <h2 className="skill-cat-name">{category}</h2>
      <p className="skill-cat-desc">{description}</p>
      <div className="skill-tags">
        {skills.map((skill) => (
          <span key={skill} className="skill-tag">{skill}</span>
        ))}
      </div>
    </motion.div>
  )
}
