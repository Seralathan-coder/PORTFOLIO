import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { personalInfo } from '../data/personalInfo'

export function Footer() {
  return (
    <footer
      style={{
        position: 'relative',
        zIndex: 2,
        padding: '48px 0 40px',
        borderTop: '1px solid rgba(20,20,18,0.1)',
        background: 'var(--bg)',
      }}
    >
      <div className="container-shell footer-inner">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <p style={{ fontFamily: 'var(--serif)', fontSize: 28, color: 'var(--ink)', letterSpacing: '-0.02em' }}>
            Seralathan D<span style={{ color: '#8a857d' }}>.</span>
          </p>
          <p style={{ fontSize: 13, color: '#6a665f', maxWidth: 340, lineHeight: 1.7 }}>
            Software Developer building reliable applications and exploring intelligent technologies.
          </p>
        </div>

        <div className="footer-links">
          <div className="footer-col">
            <p className="footer-label">Navigate</p>
            <div className="footer-list">
              <Link to="/about" className="footer-link">About</Link>
              <Link to="/skills" className="footer-link">Skills</Link>
              <Link to="/projects" className="footer-link">Projects</Link>
              <Link to="/experience" className="footer-link">Experience</Link>
              <Link to="/contact" className="footer-link">Contact</Link>
            </div>
          </div>
          <div className="footer-col">
            <p className="footer-label">Connect</p>
            <div className="footer-list">
              <a href={`mailto:${personalInfo.email}`} className="footer-link footer-link-ext">
                <span>Email</span><ArrowUpRight size={13} />
              </a>
              <a href={personalInfo.github} target="_blank" rel="noreferrer noopener" className="footer-link footer-link-ext">
                <span>GitHub</span><ArrowUpRight size={13} />
              </a>
              <a href={personalInfo.linkedin} target="_blank" rel="noreferrer noopener" className="footer-link footer-link-ext">
                <span>LinkedIn</span><ArrowUpRight size={13} />
              </a>
            </div>
          </div>
        </div>
      </div>
      <div className="container-shell" style={{ marginTop: 36, paddingTop: 20, borderTop: '1px solid rgba(20,20,18,0.08)', display: 'flex', justifyContent: 'space-between', gap: 16, flexWrap: 'wrap' }}>
        <p style={{ fontSize: 12, color: '#7a7670', letterSpacing: '0.01em' }}>
          © {new Date().getFullYear()} Seralathan D. Crafted with care.
        </p>
        <p style={{ fontSize: 12, color: '#7a7670', letterSpacing: '0.01em' }}>
          Java · Spring Boot · React.js · Agentic AI
        </p>
      </div>

      <style>{`
        .footer-inner {
          display: flex;
          justify-content: space-between;
          gap: 48px;
          align-items: flex-start;
        }
        .footer-links {
          display: flex;
          gap: 72px;
        }
        .footer-label {
          font-size: 10px;
          font-weight: 500;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: #7a7670;
          margin-bottom: 16px;
        }
        .footer-list {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }
        .footer-link {
          font-size: 14px;
          color: #5f5c56;
          transition: color 0.25s ease, transform 0.25s ease;
          display: inline-block;
        }
        .footer-link:hover {
          color: #141412;
          transform: translateX(2px);
        }
        .footer-link-ext {
          display: inline-flex;
          align-items: center;
          gap: 6px;
        }
        @media (max-width: 720px) {
          .footer-inner { flex-direction: column; gap: 36px; }
          .footer-links { gap: 48px; width: 100%; justify-content: space-between; flex-wrap: wrap; }
        }
      `}</style>
    </footer>
  )
}
