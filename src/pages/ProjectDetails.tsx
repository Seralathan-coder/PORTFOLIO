import { useEffect } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, ExternalLink } from 'lucide-react'
import { GitHubIcon } from '../components/GitHubIcon'
import { getProjectBySlug, projects } from '../data/projects'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { SporeAtmosphere } from '../components/SporeAtmosphere'
import { Navbar } from '../components/Navbar'
import { ElasticText } from '../components/ElasticText'
import { personalInfo } from '../data/personalInfo'

export function ProjectDetails() {
  const { slug = '' } = useParams()
  const navigate = useNavigate()
  const reduced = useReducedMotion()
  const project = getProjectBySlug(slug)

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' })
    document.documentElement.classList.remove('intro-locked')
    document.body.classList.add('intro-done')
    if (project) {
      document.title = `${project.name} — ${personalInfo.displayName}`
    }
    return () => {
      document.title = `${personalInfo.displayName} — ${personalInfo.title}`
    }
  }, [project])

  const goBackToProjects = () => {
    try {
      sessionStorage.setItem('ud_intro_done', '1')
    } catch {
      // ignore storage errors
    }
    navigate('/#work')
  }

  if (!project) {
    return (
      <>
        <SporeAtmosphere reduced={reduced} />
        <Navbar visible />
        <main className="ud-pd-main">
          <div className="ud-pd-shell">
            <h1 className="ud-pd-title">Project not found</h1>
            <p className="ud-pd-lead">That project route does not exist.</p>
            <button type="button" className="ud-btn" onClick={goBackToProjects}>
              <ArrowLeft size={16} /> Back to Projects
            </button>
          </div>
        </main>
      </>
    )
  }

  const currentIdx = projects.findIndex((p) => p.id === project.id)
  const prevProject = currentIdx > 0 ? projects[currentIdx - 1] : null
  const nextProject = currentIdx < projects.length - 1 ? projects[currentIdx + 1] : null

  return (
    <>
      <SporeAtmosphere reduced={reduced} />
      <Navbar visible />

      <main className="ud-pd-main">
        <article className="ud-pd-shell">
          <div className="ud-pd-topbar">
            <button type="button" className="ud-btn outline" onClick={goBackToProjects}>
              <ArrowLeft size={16} /> Back to Projects
            </button>
            <span className="ud-pd-duration">{project.duration}</span>
          </div>

          <header className="ud-pd-header">
            <div className="ud-pd-kicker">Project Case Study · 0{currentIdx + 1}</div>
            <h1 className="ud-pd-title">
              <ElasticText text={project.name.toUpperCase()} reduced={reduced} stretchScale={0.26} />
            </h1>
            <p className="ud-pd-lead">{project.overview}</p>

            <div className="ud-pd-repo-row">
              {project.repos.map((repo) => (
                <a
                  key={repo.url}
                  className="ud-btn"
                  href={repo.url}
                  target="_blank"
                  rel="noreferrer noopener"
                >
                  <GitHubIcon size={16} />
                  <span>{repo.label}</span>
                  <ExternalLink size={14} />
                </a>
              ))}
              <button type="button" className="ud-btn outline" onClick={goBackToProjects}>
                <ArrowLeft size={16} /> Back to Projects
              </button>
            </div>
          </header>

          {/* Technology Stack */}
          <section className="ud-pd-section">
            <h2 className="ud-pd-h2">Technology Stack</h2>
            <div className="ud-pd-chips">
              {project.technologies.map((tech) => (
                <span key={tech} className="ud-chip ud-chip-lg">
                  {tech}
                </span>
              ))}
            </div>
          </section>

          {/* Problem & Solution */}
          <section className="ud-pd-grid-2">
            <div className="ud-card ud-pd-card">
              <h3>Problem Statement</h3>
              <p>{project.problem}</p>
            </div>
            <div className="ud-card ud-pd-card">
              <h3>Solution</h3>
              <p>{project.solution}</p>
            </div>
          </section>

          {/* Architecture / Workflow Illustration */}
          <section className="ud-pd-section">
            <h2 className="ud-pd-h2">System Flow & Architecture</h2>
            <div className="ud-arch-grid">
              {project.architecture.map((step, i) => (
                <div key={step.stage} className="ud-arch-step">
                  <div className="ud-arch-badge">{step.stage}</div>
                  <h3>{step.title}</h3>
                  <p>{step.detail}</p>
                  {i < project.architecture.length - 1 && (
                    <span className="ud-arch-arrow" aria-hidden="true">
                      →
                    </span>
                  )}
                </div>
              ))}
            </div>
          </section>

          {/* What I Developed & Key Features */}
          <section className="ud-pd-grid-2">
            <div className="ud-card ud-pd-card">
              <h3>What I Personally Developed</h3>
              <ul className="ud-pd-list">
                {project.contributions.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="ud-card ud-pd-card">
              <h3>Key Features</h3>
              <ul className="ud-pd-list">
                {project.keyFeatures.map((feat) => (
                  <li key={feat}>{feat}</li>
                ))}
              </ul>
            </div>
          </section>

          {/* Bottom Project Navigation */}
          <nav className="ud-pd-footer-nav" aria-label="Project navigation">
            {prevProject ? (
              <Link className="ud-pd-nav-card" to={`/projects/${prevProject.slug}`}>
                <span className="ud-pd-nav-label">
                  <ArrowLeft size={14} /> Previous Project
                </span>
                <span className="ud-pd-nav-name">{prevProject.name}</span>
              </Link>
            ) : (
              <button type="button" className="ud-pd-nav-card" onClick={goBackToProjects}>
                <span className="ud-pd-nav-label">
                  <ArrowLeft size={14} /> All Projects
                </span>
                <span className="ud-pd-nav-name">Back to Portfolio</span>
              </button>
            )}

            {nextProject ? (
              <Link className="ud-pd-nav-card right" to={`/projects/${nextProject.slug}`}>
                <span className="ud-pd-nav-label">
                  Next Project <ArrowRight size={14} />
                </span>
                <span className="ud-pd-nav-name">{nextProject.name}</span>
              </Link>
            ) : (
              <button type="button" className="ud-pd-nav-card right" onClick={goBackToProjects}>
                <span className="ud-pd-nav-label">
                  All Projects <ArrowRight size={14} />
                </span>
                <span className="ud-pd-nav-name">Back to Portfolio</span>
              </button>
            )}
          </nav>
        </article>
      </main>

      <footer className="ud-footer">
        <div>© {personalInfo.displayName}</div>
      </footer>
    </>
  )
}
