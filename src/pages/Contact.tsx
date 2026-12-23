import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight, Mail, Send, CheckCircle2 } from 'lucide-react'

function GitHubIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
    </svg>
  )
}

function LinkedInIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  )
}
import { PageTransition } from '../components/PageTransition'
import { personalInfo } from '../data/personalInfo'
import { revealVariants } from '../animations/pageVariants'

type FormData = {
  name: string
  email: string
  subject: string
  message: string
}

type FormErrors = Partial<Record<keyof FormData, string>>

// Optional: set a Formspree endpoint (or similar) to enable direct submissions.
// Example: 'https://formspree.io/f/yourFormId'
const FORM_ENDPOINT = ''

export function Contact() {
  const [form, setForm] = useState<FormData>({ name: '', email: '', subject: '', message: '' })
  const [errors, setErrors] = useState<FormErrors>({})
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle')
  const [statusMsg, setStatusMsg] = useState('')

  const onChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    setErrors((prev) => ({ ...prev, [name]: undefined }))
  }

  const validate = (): FormErrors => {
    const next: FormErrors = {}
    if (!form.name.trim()) next.name = 'Please enter your full name.'
    if (!form.email.trim()) next.email = 'Please enter your email address.'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) next.email = 'Please enter a valid email address.'
    if (!form.subject.trim()) next.subject = 'Please enter a subject.'
    if (!form.message.trim()) next.message = 'Please enter a message.'
    else if (form.message.trim().length < 10) next.message = 'Please write a little more so I can understand your message (at least 10 characters).'
    return next
  }

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatusMsg('')
    const nextErrors = validate()
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      setStatus('idle')
      return
    }

    // If an endpoint is configured, POST to it. Otherwise use mailto (real, no fake backend).
    if (FORM_ENDPOINT) {
      try {
        setStatus('submitting')
        const res = await fetch(FORM_ENDPOINT, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(form),
        })
        if (res.ok) {
          setStatus('success')
          setStatusMsg('Thank you — your message was sent successfully.')
          setForm({ name: '', email: '', subject: '', message: '' })
        } else {
          setStatus('error')
          setStatusMsg('Something went wrong while sending. Please try again or email me directly.')
        }
      } catch {
        setStatus('error')
        setStatusMsg('Unable to send right now. Please try again or email me directly.')
      }
      return
    }

    // Mailto fallback (functional, honest)
    const subject = encodeURIComponent(form.subject.trim())
    const body = encodeURIComponent(
      `Hi Seralathan,\n\n${form.message.trim()}\n\n---\nFrom: ${form.name.trim()} (${form.email.trim()})`
    )
    window.location.href = `mailto:${personalInfo.email}?subject=${subject}&body=${body}`
    setStatus('success')
    setStatusMsg('Your email client was opened with the message pre-filled. If it did not open, you can email me directly.')
  }

  return (
    <PageTransition className="page-wrap">
      <div className="container-shell">
        <div style={{ maxWidth: 980 }}>
          <motion.p className="section-kicker" variants={revealVariants} initial="hidden" animate="visible" custom={0}>
            Contact
          </motion.p>
          <motion.h1
            className="editorial-heading"
            style={{ fontSize: 'clamp(52px, 7.5vw, 112px)', marginTop: 22, lineHeight: 0.9 }}
            variants={revealVariants}
            initial="hidden"
            animate="visible"
            custom={1}
          >
            <span style={{ display: 'block' }}>Have an idea?</span>
            <span style={{ display: 'block' }}><em>Let&apos;s build something meaningful.</em></span>
          </motion.h1>
          <motion.p
            variants={revealVariants}
            initial="hidden"
            animate="visible"
            custom={2}
            style={{ marginTop: 28, fontSize: 16, lineHeight: 1.9, color: '#5f5c56', maxWidth: 620 }}
          >
            Whether it&apos;s an opportunity, a collaboration, or just a conversation about software — I&apos;d be glad to hear from you.
          </motion.p>
        </div>

        <div className="hairline" style={{ margin: '40px 0 0' }} />

        <div className="contact-grid">
          <motion.div
            className="contact-info"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.7 }}
          >
            <p className="section-kicker" style={{ marginBottom: 24 }}>Get in touch</p>
            <p style={{ fontFamily: 'var(--serif)', fontSize: 34, lineHeight: 1.2, color: '#141412', letterSpacing: '-0.02em', marginBottom: 24, maxWidth: 420 }}>
              Let&apos;s turn a good idea into something real.
            </p>
            <p style={{ fontSize: 14, lineHeight: 1.9, color: '#5f5c56', marginBottom: 36, maxWidth: 420 }}>
              I&apos;m open to software development opportunities, internships, collaborations, and interesting conversations about technology.
            </p>

            <div className="contact-links">
              <a className="contact-link-row" href={`mailto:${personalInfo.email}`} data-cursor="Open">
                <span className="contact-link-icon"><Mail size={18} strokeWidth={1.4} /></span>
                <span className="contact-link-body">
                  <span className="contact-link-label">Email</span>
                  <span className="contact-link-value">{personalInfo.email}</span>
                </span>
                <ArrowUpRight size={16} className="contact-link-arrow" />
              </a>
              <a className="contact-link-row" href={personalInfo.github} target="_blank" rel="noreferrer noopener" data-cursor="Open">
                <span className="contact-link-icon"><GitHubIcon size={18} /></span>
                <span className="contact-link-body">
                  <span className="contact-link-label">GitHub</span>
                  <span className="contact-link-value">github.com/Seralathan-coder</span>
                </span>
                <ArrowUpRight size={16} className="contact-link-arrow" />
              </a>
              <a className="contact-link-row" href={personalInfo.linkedin} target="_blank" rel="noreferrer noopener" data-cursor="Open">
                <span className="contact-link-icon"><LinkedInIcon size={18} /></span>
                <span className="contact-link-body">
                  <span className="contact-link-label">LinkedIn</span>
                  <span className="contact-link-value">Connect on LinkedIn</span>
                </span>
                <ArrowUpRight size={16} className="contact-link-arrow" />
              </a>
            </div>

            <p style={{ marginTop: 28, fontSize: 12, lineHeight: 1.8, color: '#7a7670', maxWidth: 420 }}>
              LinkedIn URL is configurable in <code style={{ fontFamily: 'ui-monospace, monospace', fontSize: 11, background: 'rgba(20,20,18,0.04)', padding: '2px 6px' }}>src/data/personalInfo.ts</code>.
            </p>
          </motion.div>

          <motion.div
            className="contact-form-wrap"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <form className="contact-form" onSubmit={onSubmit} noValidate>
              <div className="form-row">
                <div className="form-field">
                  <label className="field-label" htmlFor="name">Full name</label>
                  <input
                    className={`field-input${errors.name ? ' error' : ''}`}
                    id="name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    placeholder="Your name"
                    value={form.name}
                    onChange={onChange}
                    aria-invalid={!!errors.name}
                    aria-describedby={errors.name ? 'name-error' : undefined}
                  />
                  {errors.name && <p className="field-error" id="name-error" role="alert">{errors.name}</p>}
                </div>
                <div className="form-field">
                  <label className="field-label" htmlFor="email">Email address</label>
                  <input
                    className={`field-input${errors.email ? ' error' : ''}`}
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    value={form.email}
                    onChange={onChange}
                    aria-invalid={!!errors.email}
                    aria-describedby={errors.email ? 'email-error' : undefined}
                  />
                  {errors.email && <p className="field-error" id="email-error" role="alert">{errors.email}</p>}
                </div>
              </div>

              <div className="form-field">
                <label className="field-label" htmlFor="subject">Subject</label>
                <input
                  className={`field-input${errors.subject ? ' error' : ''}`}
                  id="subject"
                  name="subject"
                  type="text"
                  placeholder="What's this about?"
                  value={form.subject}
                  onChange={onChange}
                  aria-invalid={!!errors.subject}
                  aria-describedby={errors.subject ? 'subject-error' : undefined}
                />
                {errors.subject && <p className="field-error" id="subject-error" role="alert">{errors.subject}</p>}
              </div>

              <div className="form-field">
                <label className="field-label" htmlFor="message">Message</label>
                <textarea
                  className={`field-input field-textarea${errors.message ? ' error' : ''}`}
                  id="message"
                  name="message"
                  rows={6}
                  placeholder="Tell me about your idea, opportunity, or question..."
                  value={form.message}
                  onChange={onChange}
                  aria-invalid={!!errors.message}
                  aria-describedby={errors.message ? 'message-error' : undefined}
                />
                {errors.message && <p className="field-error" id="message-error" role="alert">{errors.message}</p>}
              </div>

              <div className="form-actions">
                <button type="submit" className="btn-primary" disabled={status === 'submitting'} data-cursor="Send">
                  <span>{status === 'submitting' ? 'Sending...' : 'Send Message'}</span>
                  <Send size={15} strokeWidth={1.5} />
                </button>
                <p className="form-note">
                  {FORM_ENDPOINT ? 'Your message will be sent directly.' : 'This will open your email client with the message pre-filled.'}
                </p>
              </div>

              {statusMsg && (
                <div className={`form-status ${status === 'error' ? 'is-error' : 'is-success'}`} role="status" aria-live="polite">
                  {status !== 'error' && <CheckCircle2 size={16} strokeWidth={1.5} />}
                  <p>{statusMsg}</p>
                </div>
              )}
            </form>
          </motion.div>
        </div>
      </div>

      <style>{`
        .contact-grid {
          display: grid;
          grid-template-columns: minmax(0, 0.85fr) minmax(0, 1.15fr);
          gap: 64px;
          padding-top: 44px;
          align-items: start;
        }
        .contact-links {
          display: flex;
          flex-direction: column;
        }
        .contact-link-row {
          display: flex;
          align-items: center;
          gap: 16px;
          padding: 18px 0;
          border-bottom: 1px solid rgba(20,20,18,0.1);
          text-decoration: none;
          color: inherit;
          transition: transform 0.25s ease;
        }
        .contact-link-row:hover { transform: translateX(3px); }
        .contact-link-icon {
          width: 44px;
          height: 44px;
          border: 1px solid rgba(20,20,18,0.1);
          background: rgba(255,255,255,0.5);
          display: inline-flex;
          align-items: center;
          justify-content: center;
          color: #141412;
          flex-shrink: 0;
        }
        .contact-link-body {
          display: flex;
          flex-direction: column;
          gap: 4px;
          min-width: 0;
          flex: 1;
        }
        .contact-link-label {
          font-size: 10px;
          font-weight: 600;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          color: #7a7670;
        }
        .contact-link-value {
          font-size: 14px;
          color: #141412;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }
        .contact-link-arrow { color: #5f5c56; flex-shrink: 0; }
        .contact-form-wrap {
          padding: 34px 32px;
          background: rgba(255,255,255,0.42);
          border: 1px solid rgba(255,255,255,0.72);
          backdrop-filter: blur(14px);
          -webkit-backdrop-filter: blur(14px);
          box-shadow: 0 14px 40px rgba(20,20,18,0.05);
        }
        .contact-form { display: flex; flex-direction: column; gap: 24px; }
        .form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 24px; }
        .field-textarea { resize: vertical; min-height: 140px; line-height: 1.7; padding-top: 12px; }
        .form-actions { display: flex; align-items: center; gap: 20px; flex-wrap: wrap; padding-top: 8px; }
        .form-note { font-size: 12px; line-height: 1.7; color: #7a7670; max-width: 300px; }
        .form-status {
          display: flex;
          gap: 12px;
          align-items: flex-start;
          padding: 14px 16px;
          border-radius: 2px;
          font-size: 13px;
          line-height: 1.7;
        }
        .form-status.is-success { background: rgba(60, 90, 60, 0.06); color: #3f5a3f; border: 1px solid rgba(60,90,60,0.12); }
        .form-status.is-error { background: rgba(164, 84, 68, 0.06); color: #8a3f35; border: 1px solid rgba(164,84,68,0.12); }
        @media (max-width: 980px) {
          .contact-grid { grid-template-columns: 1fr; gap: 40px; }
        }
        @media (max-width: 640px) {
          .form-row { grid-template-columns: 1fr; gap: 24px; }
          .contact-form-wrap { padding: 24px 20px; }
        }
      `}</style>
    </PageTransition>
  )
}
