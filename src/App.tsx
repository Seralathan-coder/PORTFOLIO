import { useEffect, useState } from 'react'
import { BrowserRouter, Link, Route, Routes, useLocation } from 'react-router-dom'
import { ArrowUpRight, Download } from 'lucide-react'
import { GitHubIcon } from './components/GitHubIcon'
import { personalInfo } from './data/personalInfo'
import { skillCategories } from './data/skills'
import { experiences } from './data/experience'
import { projects } from './data/projects'
import { certifications } from './data/certifications'
import { useReducedMotion } from './hooks/useReducedMotion'
import { SporeAtmosphere } from './components/SporeAtmosphere'
import { Navbar } from './components/Navbar'
import { HeroSection } from './components/HeroSection'
import { KineticBand } from './components/KineticBand'
import { ElasticText } from './components/ElasticText'
import { AlphabetWall } from './components/AlphabetWall'
import { ContactGrid } from './components/ContactGrid'
import { ProjectDetails } from './pages/ProjectDetails'

function useTiltHandlers(reduced: boolean) {
  const onPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (reduced) return
    const el = e.currentTarget
    const rect = el.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width - 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5
    el.style.transform = `perspective(700px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg)`
  }
  const onPointerLeave = (e: React.PointerEvent<HTMLElement>) => {
    e.currentTarget.style.transform = ''
  }
  return { onPointerMove, onPointerLeave }
}

function getInitialIntroDone(): boolean {
  if (typeof window === 'undefined') return false
  if (window.location.hash) return true
  try {
    return sessionStorage.getItem('ud_intro_done') === '1'
  } catch {
    return false
  }
}

function PortfolioHome() {
  const reduced = useReducedMotion()
  const location = useLocation()
  const [introDone, setIntroDone] = useState<boolean>(() => getInitialIntroDone())
  const [eduOpen, setEduOpen] = useState(true)
  const tilt = useTiltHandlers(reduced)

  const handleIntroDone = () => {
    setIntroDone(true)
    try {
      sessionStorage.setItem('ud_intro_done', '1')
    } catch {
      // ignore storage errors
    }
  }

  const handleReplayIntro = () => {
    try {
      sessionStorage.removeItem('ud_intro_done')
    } catch {
      // ignore
    }
    window.scrollTo({ top: 0, behavior: 'auto' })
    window.location.href = '/'
  }

  // Smoothly scroll to hash target when returning from a project page (e.g. /#work)
  useEffect(() => {
    if (!location.hash) return
    setIntroDone(true)
    document.documentElement.classList.remove('intro-locked')
    document.body.classList.add('intro-done')
    const id = location.hash.replace('#', '')
    const timer = window.setTimeout(() => {
      const target = document.getElementById(id)
      if (target) {
        target.querySelectorAll('.rv, .ud-tl-item').forEach((el) => el.classList.add('show'))
        target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' })
      }
    }, 80)
    return () => window.clearTimeout(timer)
  }, [location.hash, reduced])

  // Generous scroll-reveal observer + viewport fallback so nothing ever stays stuck invisible
  useEffect(() => {
    const els = Array.from(document.querySelectorAll('.rv, .ud-tl-item'))
    if (reduced) {
      els.forEach((el) => el.classList.add('show'))
      return
    }

    const revealVisible = () => {
      const cutoff = window.innerHeight * 1.04
      for (const el of els) {
        if (el.classList.contains('show')) continue
        const rect = el.getBoundingClientRect()
        if (rect.top <= cutoff) {
          el.classList.add('show')
        }
      }
    }

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('show')
            io.unobserve(entry.target)
          }
        }
      },
      { threshold: 0.02, rootMargin: '0px 0px 40px 0px' }
    )
    els.forEach((el) => io.observe(el))
    revealVisible()

    window.addEventListener('scroll', revealVisible, { passive: true })
    window.addEventListener('resize', revealVisible, { passive: true })

    return () => {
      io.disconnect()
      window.removeEventListener('scroll', revealVisible)
      window.removeEventListener('resize', revealVisible)
    }
  }, [reduced, introDone])

  return (
    <>
      <SporeAtmosphere reduced={reduced} />
      <Navbar visible={introDone} />

      <HeroSection
        reduced={reduced}
        introDone={introDone}
        onIntroDone={handleIntroDone}
      />

      <main className="ud-main">
        {/* Fixed Animated Text Band: BUILDING / THINKING / DEVELOPING / CREATING */}
        <KineticBand reduced={reduced} />

        {/* About & Education */}
        <section id="about" className="ud-section">
          <h2 className="ud-h2 rv">
            <ElasticText text="ABOUT ME" reduced={reduced} accentFrom={6} />
          </h2>
          <div className="ud-about rv">
            <div className="ud-photo-frame">
              <img src={personalInfo.photo} alt={`Photo of ${personalInfo.displayName}`} />
            </div>
            <div className="ud-about-copy">
              {personalInfo.summaryParagraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}

              <div className="ud-about-actions">
                <a
                  className="ud-btn"
                  href={personalInfo.resumePath}
                  download={personalInfo.resumeFilename}
                >
                  <Download size={16} /> Download Resume
                </a>
                <a
                  className="ud-btn outline"
                  href={personalInfo.github}
                  target="_blank"
                  rel="noreferrer noopener"
                >
                  GitHub <ArrowUpRight size={15} />
                </a>
                <a
                  className="ud-btn outline"
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noreferrer noopener"
                >
                  LinkedIn <ArrowUpRight size={15} />
                </a>
                <a
                  className="ud-btn outline"
                  href={personalInfo.leetcode}
                  target="_blank"
                  rel="noreferrer noopener"
                >
                  LeetCode <ArrowUpRight size={15} />
                </a>
              </div>

              <button
                type="button"
                className="ud-card"
                aria-expanded={eduOpen}
                onClick={() => setEduOpen((v) => !v)}
                {...tilt}
              >
                <div className="ud-edu-head">
                  <h3 style={{ marginBottom: 4 }}>Education</h3>
                  <span className="ud-edu-toggle">{eduOpen ? 'Less −' : 'More +'}</span>
                </div>
                <div style={{ color: 'var(--tan)', fontSize: 19 }}>
                  {personalInfo.education.institution}
                </div>
                <div style={{ color: 'var(--tan-dim)', marginTop: 2 }}>
                  {personalInfo.education.degree} · {personalInfo.education.university}
                </div>
                <div style={{ color: 'var(--ember)', marginTop: 6, fontSize: 16 }}>
                  {personalInfo.education.duration} · CGPA {personalInfo.education.cgpa}
                </div>
                {eduOpen && (
                  <div className="ud-edu-more">
                    Higher Secondary Certificate (HSC): <strong>{personalInfo.education.hsc}</strong>
                    <br />
                    <span style={{ display: 'inline-block', marginTop: 6 }}>
                      Focus: {personalInfo.education.interests}
                    </span>
                  </div>
                )}
              </button>
            </div>
          </div>
        </section>

        {/* Technical Skills */}
        <section id="skills" className="ud-section">
          <h2 className="ud-h2">
            <ElasticText text="TECHNICAL SKILLS" reduced={reduced} accentFrom={10} />
          </h2>
          <div className="ud-grid">
            {skillCategories.map((cat) => (
              <div key={cat.name} className="ud-card" {...tilt}>
                <h3>{cat.name}</h3>
                <p className="ud-card-desc">{cat.description}</p>
                <div>
                  {cat.skills.map((skill) => (
                    <span key={skill} className="ud-chip">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Experience Timeline */}
        <section id="exp" className="ud-section">
          <h2 className="ud-h2">
            <ElasticText text="EXPERIENCE" reduced={reduced} />
          </h2>
          <div className="ud-tl">
            {experiences.map((exp, idx) => (
              <article key={exp.id} className="ud-tl-item">
                <div className="ud-tl-kicker">
                  0{idx + 1} · {exp.company}
                </div>
                <h3>{exp.role}</h3>
                <span className="ud-tl-meta">
                  {exp.company} · {exp.duration}
                  {exp.location ? ` · ${exp.location}` : ''}
                </span>
                <ul className="ud-tl-list">
                  {exp.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        {/* Projects — clicking navigates to dedicated case study route */}
        <section id="work" className="ud-section">
          <h2 className="ud-h2">
            <ElasticText text="PROJECTS" reduced={reduced} />
          </h2>
          <p style={{ color: 'var(--tan-dim)', marginBottom: 32, maxWidth: '42em' }}>
            Click any project to open its full case study — problem, solution, architecture flow, what I personally developed, and project-specific source code.
          </p>
          <div className="ud-projects-grid">
            {projects.map((project, idx) => (
              <article key={project.id} className="ud-project-card" {...tilt}>
                <Link
                  to={`/projects/${project.slug}`}
                  className="ud-project-card-link"
                  aria-label={`Open ${project.name} case study`}
                >
                  <div className="ud-project-card-top">
                    <span className="ud-project-num">0{idx + 1}</span>
                    <span className="ud-project-duration">{project.duration}</span>
                  </div>
                  <h3 className="ud-project-title">{project.name}</h3>
                  <p className="ud-project-summary">{project.summary}</p>
                  <div className="ud-project-techs">
                    {project.technologies.map((tech) => (
                      <span key={tech} className="ud-chip">
                        {tech}
                      </span>
                    ))}
                  </div>
                  <span className="ud-project-cta">
                    View Case Study <ArrowUpRight size={16} />
                  </span>
                </Link>

                <div className="ud-project-repos">
                  {project.repos.map((repo) => (
                    <a
                      key={repo.url}
                      href={repo.url}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="ud-project-repo-link"
                    >
                      <GitHubIcon size={14} /> {repo.label}
                    </a>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Certifications */}
        <section id="certs" className="ud-section">
          <h2 className="ud-h2">
            <ElasticText text="CERTIFICATIONS" reduced={reduced} />
          </h2>
          <div className="ud-grid">
            {certifications.map((cert) => (
              <div key={cert.id} className="ud-card ud-cert-card rv" {...tilt}>
                <div className="ud-cert-title">{cert.title}</div>
                {cert.detail && <div className="ud-cert-year">{cert.detail}</div>}
              </div>
            ))}
          </div>
        </section>

        {/* Contact + Hawkins Alphabet Wall */}
        <section id="contact" className="ud-section">
          <h2 className="ud-h2">
            <ElasticText text="LET'S BUILD" reduced={reduced} />
            <br />
            <ElasticText text="MEANINGFUL" reduced={reduced} accentFrom={0} />
          </h2>
          <p className="rv" style={{ color: 'var(--tan-dim)', maxWidth: '42em' }}>
            Type a message. The wall lights it up, Hawkins style. Hover or tap any letter too.
          </p>
          <div className="rv">
            <AlphabetWall />
          </div>
          <div className="ud-contact-actions rv">
            <a
              className="ud-btn outline"
              href={personalInfo.resumePath}
              download={personalInfo.resumeFilename}
            >
              <Download size={16} /> Download Resume
            </a>
          </div>
          <ContactGrid reduced={reduced} />
        </section>
      </main>

      <footer className="ud-footer">
        <div className="ud-footer-btns">
          <button
            type="button"
            className="ud-back-top"
            onClick={() => window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' })}
          >
            Back to top ↑
          </button>
          <button type="button" className="ud-back-top" onClick={handleReplayIntro}>
            Replay ID Card Intro
          </button>
        </div>
        <div>© {personalInfo.displayName} · {personalInfo.location}</div>
      </footer>
    </>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<PortfolioHome />} />
        <Route path="/projects/:slug" element={<ProjectDetails />} />
        <Route path="*" element={<PortfolioHome />} />
      </Routes>
    </BrowserRouter>
  )
}
