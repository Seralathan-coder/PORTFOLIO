import { useState } from 'react'
import { ArrowUpRight, Check, Code2, Copy, Mail, MapPin, Phone } from 'lucide-react'
import { personalInfo } from '../data/personalInfo'
import { GitHubIcon } from './GitHubIcon'
import { SpeedingText } from './SpeedingText'

function LinkedInIcon({ size = 18 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  )
}

export function ContactGrid({ reduced = false }: { reduced?: boolean }) {
  const [copiedKey, setCopiedKey] = useState<'phone' | 'email' | null>(null)

  const handleCopy = async (key: 'phone' | 'email', value: string) => {
    try {
      await navigator.clipboard.writeText(value)
      setCopiedKey(key)
      window.setTimeout(() => setCopiedKey((prev) => (prev === key ? null : prev)), 1800)
    } catch {
      // Clipboard API may be blocked in insecure contexts
    }
  }

  return (
    <div className="ud-contact-panel rv">
      <div className="ud-contact-panel-head">
        <span className="ud-contact-kicker">
          <span className="ud-live-dot" aria-hidden="true" />
          Direct Contact
        </span>
        <span className="ud-contact-status">Available for roles &amp; collaborations</span>
      </div>

      {/* Primary Contact Details (Phone, Email, Location) */}
      <div className="ud-contact-primary">
        <div className="ud-contact-card priority">
          <div className="ud-contact-icon" aria-hidden="true">
            <Mail size={20} />
          </div>
          <div className="ud-contact-body">
            <span className="ud-contact-label">Email</span>
            <a className="ud-contact-value" href={`mailto:${personalInfo.email}`}>
              {personalInfo.email}
            </a>
          </div>
          <button
            type="button"
            className={`ud-copy-btn${copiedKey === 'email' ? ' copied' : ''}`}
            onClick={() => handleCopy('email', personalInfo.email)}
            aria-label="Copy email address"
            title="Copy email"
          >
            {copiedKey === 'email' ? <Check size={15} /> : <Copy size={15} />}
            <span>{copiedKey === 'email' ? 'Copied' : 'Copy'}</span>
          </button>
        </div>

        <div className="ud-contact-card priority">
          <div className="ud-contact-icon" aria-hidden="true">
            <Phone size={20} />
          </div>
          <div className="ud-contact-body">
            <span className="ud-contact-label">Phone</span>
            <a className="ud-contact-value" href={personalInfo.phoneHref}>
              <SpeedingText text={personalInfo.phone} reduced={reduced} />
            </a>
          </div>
          <button
            type="button"
            className={`ud-copy-btn${copiedKey === 'phone' ? ' copied' : ''}`}
            onClick={() => handleCopy('phone', personalInfo.phone)}
            aria-label="Copy phone number"
            title="Copy phone"
          >
            {copiedKey === 'phone' ? <Check size={15} /> : <Copy size={15} />}
            <span>{copiedKey === 'phone' ? 'Copied' : 'Copy'}</span>
          </button>
        </div>

        <div className="ud-contact-card">
          <div className="ud-contact-icon" aria-hidden="true">
            <MapPin size={20} />
          </div>
          <div className="ud-contact-body">
            <span className="ud-contact-label">Location</span>
            <span className="ud-contact-value static">{personalInfo.location}</span>
          </div>
        </div>
      </div>

      {/* Social & Coding Profiles */}
      <div className="ud-contact-profiles">
        <a
          className="ud-profile-card"
          href={personalInfo.linkedin}
          target="_blank"
          rel="noreferrer noopener"
        >
          <span className="ud-profile-icon" aria-hidden="true">
            <LinkedInIcon size={18} />
          </span>
          <span className="ud-profile-meta">
            <span className="ud-profile-name">LinkedIn</span>
            <span className="ud-profile-handle">in/seralathan-d</span>
          </span>
          <ArrowUpRight className="ud-profile-arrow" size={16} />
        </a>

        <a
          className="ud-profile-card"
          href={personalInfo.github}
          target="_blank"
          rel="noreferrer noopener"
        >
          <span className="ud-profile-icon" aria-hidden="true">
            <GitHubIcon size={18} />
          </span>
          <span className="ud-profile-meta">
            <span className="ud-profile-name">GitHub</span>
            <span className="ud-profile-handle">@Seralathan-coder</span>
          </span>
          <ArrowUpRight className="ud-profile-arrow" size={16} />
        </a>

        <a
          className="ud-profile-card"
          href={personalInfo.leetcode}
          target="_blank"
          rel="noreferrer noopener"
        >
          <span className="ud-profile-icon" aria-hidden="true">
            <Code2 size={18} />
          </span>
          <span className="ud-profile-meta">
            <span className="ud-profile-name">LeetCode</span>
            <span className="ud-profile-handle">u/Seralathan_20</span>
          </span>
          <ArrowUpRight className="ud-profile-arrow" size={16} />
        </a>
      </div>
    </div>
  )
}
