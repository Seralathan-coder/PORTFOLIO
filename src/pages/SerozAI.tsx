import { motion } from 'framer-motion'
import { ArrowUpRight, Brain, MessageSquareCode, Workflow, ShieldCheck, Sparkles } from 'lucide-react'

function GitHubIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
    </svg>
  )
}
import { PageTransition } from '../components/PageTransition'
import { personalInfo } from '../data/personalInfo'
import { revealVariants } from '../animations/pageVariants'

const capabilities = [
  {
    icon: Brain,
    title: 'Agentic AI Capabilities',
    text: 'Designed around an agentic approach that can reason through coding tasks and assist with multi-step development workflows.',
  },
  {
    icon: Workflow,
    title: 'LLM API Integration',
    text: 'Built to connect with LLM APIs, enabling intelligent responses and development assistance powered by language models.',
  },
  {
    icon: MessageSquareCode,
    title: 'Natural-Language Coding Support',
    text: 'Helps developers describe problems in plain language and receive useful coding guidance and assistance.',
  },
  {
    icon: ShieldCheck,
    title: 'Context-Aware Assistance',
    text: 'Aims to understand the problem context so responses are more relevant, practical, and aligned with the task at hand.',
  },
]

const stack = ['Agentic AI', 'LLM APIs', 'JavaScript / TypeScript', 'Developer Tooling']

export function SerozAI() {
  return (
    <PageTransition className="page-wrap">
      <div className="container-shell">
        {/* Hero */}
        <div className="seroz-hero">
          <motion.p className="section-kicker" variants={revealVariants} initial="hidden" animate="visible" custom={0}>
            Featured Project
          </motion.p>
          <motion.h1
            className="editorial-heading"
            style={{ fontSize: 'clamp(56px, 8.5vw, 132px)', marginTop: 22, lineHeight: 0.86 }}
            variants={revealVariants}
            initial="hidden"
            animate="visible"
            custom={1}
          >
            <span style={{ display: 'block' }}>Meet</span>
            <span style={{ display: 'block' }}><em>Seroz AI.</em></span>
          </motion.h1>
          <motion.p
            variants={revealVariants}
            initial="hidden"
            animate="visible"
            custom={2}
            style={{ marginTop: 28, fontSize: 18, lineHeight: 1.9, color: '#5f5c56', maxWidth: 680, fontFamily: 'var(--serif)', letterSpacing: '-0.01em' }}
          >
            Exploring the next generation of intelligent coding assistance.
          </motion.p>
          <motion.div
            variants={revealVariants}
            initial="hidden"
            animate="visible"
            custom={3}
            style={{ marginTop: 32, display: 'flex', gap: 14, flexWrap: 'wrap' }}
          >
            <a className="btn-primary" href={personalInfo.github} target="_blank" rel="noreferrer noopener" data-cursor="Open">
              <GitHubIcon size={16} />
              <span>View on GitHub</span>
            </a>
            <a className="btn-secondary" href={`mailto:${personalInfo.email}?subject=${encodeURIComponent('About Seroz AI')}`} data-cursor="Open">
              <span>Discuss this project</span>
              <ArrowUpRight size={15} strokeWidth={1.5} />
            </a>
          </motion.div>
        </div>

        {/* Visual */}
        <motion.div
          className="seroz-visual"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="seroz-visual-inner">
            <div className="seroz-visual-ui">
              <div className="seroz-ui-top">
                <div className="seroz-ui-dots">
                  <span /><span /><span />
                </div>
                <span className="seroz-ui-title">Seroz AI — Coding Assistant</span>
                <span className="seroz-ui-badge">Agentic</span>
              </div>
              <div className="seroz-ui-body">
                <div className="seroz-ui-sidebar">
                  <p className="seroz-ui-side-label">Workspace</p>
                  <div className="seroz-ui-side-item active"><Sparkles size={13} /><span>Assistant</span></div>
                  <div className="seroz-ui-side-item"><MessageSquareCode size={13} /><span>Prompts</span></div>
                  <div className="seroz-ui-side-item"><Workflow size={13} /><span>Workflows</span></div>
                </div>
                <div className="seroz-ui-main">
                  <p className="seroz-ui-kicker">Intelligent coding assistance</p>
                  <h2 className="seroz-ui-heading">Understand. Reason. <em>Build.</em></h2>
                  <div className="seroz-ui-chat">
                    <div className="seroz-msg user">
                      <p>How can I structure a REST API for a bus tracking system?</p>
                    </div>
                    <div className="seroz-msg ai">
                      <p className="seroz-msg-label">Seroz AI</p>
                      <p>Let's break this into resources: routes, buses, drivers, and locations. I can help you define endpoints, request shapes, and a clean controller structure.</p>
                      <div className="seroz-msg-steps">
                        <span>1. Define entities</span>
                        <span>2. Map endpoints</span>
                        <span>3. Add auth &amp; roles</span>
                      </div>
                    </div>
                  </div>
                  <div className="seroz-ui-input">
                    <span>Ask Seroz to help with your code...</span>
                    <span className="seroz-ui-send">↗</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <p className="seroz-visual-caption">Concept interface — representative product preview.</p>
        </motion.div>

        {/* Overview */}
        <div className="seroz-overview">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.7 }}
          >
            <p className="section-kicker" style={{ marginBottom: 18 }}>Overview</p>
            <h2 className="editorial-heading" style={{ fontSize: 'clamp(36px, 4.8vw, 68px)', lineHeight: 0.95 }}>
              An AI assistant built for <em>developers.</em>
            </h2>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.7, delay: 0.1 }}
            style={{ maxWidth: 560 }}
          >
            <p style={{ fontSize: 15, lineHeight: 2, color: '#5f5c56', marginBottom: 18 }}>
              Seroz AI is an AI-powered coding assistant designed to help developers understand coding problems and generate development assistance using LLM APIs.
            </p>
            <p style={{ fontSize: 15, lineHeight: 2, color: '#5f5c56' }}>
              The project explores how agentic AI can support real developer workflows — from understanding a problem in natural language to offering context-aware guidance that helps move work forward.
            </p>
          </motion.div>
        </div>

        {/* Capabilities */}
        <div style={{ marginTop: 72 }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.7 }}
            style={{ marginBottom: 28 }}
          >
            <p className="section-kicker" style={{ marginBottom: 16 }}>Capabilities</p>
            <h2 className="editorial-heading" style={{ fontSize: 'clamp(34px, 4.2vw, 60px)' }}>
              Designed to <em>assist.</em>
            </h2>
          </motion.div>

          <div className="seroz-cap-grid">
            {capabilities.map((cap, i) => {
              const Icon = cap.icon
              return (
                <motion.div
                  key={cap.title}
                  className="seroz-cap-card"
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.7, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="seroz-cap-icon"><Icon size={20} strokeWidth={1.4} /></div>
                  <h3 className="seroz-cap-title">{cap.title}</h3>
                  <p className="seroz-cap-text">{cap.text}</p>
                </motion.div>
              )
            })}
          </div>
        </div>

        {/* Stack */}
        <motion.div
          className="seroz-stack"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.7 }}
        >
          <div>
            <p className="section-kicker" style={{ marginBottom: 16 }}>Technology Stack</p>
            <h2 className="editorial-heading" style={{ fontSize: 'clamp(30px, 3.8vw, 52px)' }}>Built with modern tools.</h2>
          </div>
          <div className="seroz-stack-tags">
            {stack.map((t) => (
              <span key={t} className="seroz-stack-tag">{t}</span>
            ))}
          </div>
        </motion.div>
      </div>

      <style>{`
        .seroz-hero { max-width: 980px; padding-top: 10px; }
        .seroz-visual { margin-top: 52px; }
        .seroz-visual-inner {
          background: linear-gradient(180deg, #1b1b19 0%, #141412 100%);
          border: 1px solid rgba(20,20,18,0.2);
          border-radius: 3px;
          padding: 28px;
          box-shadow: 0 30px 80px rgba(20,20,18,0.18);
          overflow: hidden;
        }
        .seroz-visual-ui {
          border: 1px solid rgba(246,241,234,0.1);
          border-radius: 4px;
          overflow: hidden;
          background: #1f1f1d;
        }
        .seroz-ui-top {
          display: flex;
          align-items: center;
          gap: 16px;
          padding: 14px 18px;
          border-bottom: 1px solid rgba(246,241,234,0.08);
          background: #1a1a18;
        }
        .seroz-ui-dots { display: flex; gap: 7px; }
        .seroz-ui-dots span { width: 9px; height: 9px; border-radius: 50%; background: rgba(246,241,234,0.18); display: block; }
        .seroz-ui-title {
          font-size: 12px;
          color: rgba(246,241,234,0.62);
          letter-spacing: 0.01em;
          flex: 1;
        }
        .seroz-ui-badge {
          font-size: 9px;
          font-weight: 600;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          color: #f6f1ea;
          padding: 7px 10px;
          border: 1px solid rgba(246,241,234,0.16);
          border-radius: 2px;
        }
        .seroz-ui-body {
          display: grid;
          grid-template-columns: 200px minmax(0, 1fr);
          min-height: 420px;
        }
        .seroz-ui-sidebar {
          padding: 24px 18px;
          border-right: 1px solid rgba(246,241,234,0.08);
          background: #191917;
        }
        .seroz-ui-side-label {
          font-size: 9px;
          font-weight: 600;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: rgba(246,241,234,0.35);
          margin-bottom: 18px;
        }
        .seroz-ui-side-item {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 11px 10px;
          font-size: 13px;
          color: rgba(246,241,234,0.55);
          border-radius: 2px;
          margin-bottom: 4px;
        }
        .seroz-ui-side-item.active {
          background: rgba(246,241,234,0.07);
          color: #f6f1ea;
        }
        .seroz-ui-main {
          padding: 36px 36px 28px;
        }
        .seroz-ui-kicker {
          font-size: 10px;
          font-weight: 600;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: rgba(246,241,234,0.38);
          margin-bottom: 16px;
        }
        .seroz-ui-heading {
          font-family: var(--serif);
          font-size: clamp(34px, 4vw, 56px);
          line-height: 1;
          color: #f6f1ea;
          letter-spacing: -0.03em;
          margin-bottom: 30px;
        }
        .seroz-ui-heading em { font-style: italic; color: #d8d2c9; }
        .seroz-ui-chat { display: flex; flex-direction: column; gap: 16px; margin-bottom: 24px; max-width: 760px; }
        .seroz-msg { padding: 18px 20px; border-radius: 2px; }
        .seroz-msg.user {
          align-self: flex-end;
          background: rgba(246,241,234,0.08);
          border: 1px solid rgba(246,241,234,0.1);
          color: rgba(246,241,234,0.82);
          font-size: 14px;
          line-height: 1.75;
          max-width: 520px;
        }
        .seroz-msg.ai {
          background: rgba(246,241,234,0.04);
          border: 1px solid rgba(246,241,234,0.08);
          color: rgba(246,241,234,0.72);
          font-size: 14px;
          line-height: 1.8;
        }
        .seroz-msg-label {
          font-size: 9px;
          font-weight: 600;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: rgba(246,241,234,0.4);
          margin-bottom: 10px;
        }
        .seroz-msg-steps { display: flex; gap: 10px; flex-wrap: wrap; margin-top: 14px; }
        .seroz-msg-steps span {
          font-size: 11px;
          color: rgba(246,241,234,0.72);
          padding: 8px 12px;
          background: rgba(246,241,234,0.06);
          border: 1px solid rgba(246,241,234,0.08);
          border-radius: 1px;
        }
        .seroz-ui-input {
          margin-top: auto;
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 16px;
          padding: 16px 18px;
          border: 1px solid rgba(246,241,234,0.1);
          background: rgba(246,241,234,0.03);
          color: rgba(246,241,234,0.35);
          font-size: 13px;
          max-width: 760px;
        }
        .seroz-ui-send {
          width: 30px; height: 30px; display: inline-flex; align-items: center; justify-content: center;
          border: 1px solid rgba(246,241,234,0.14); color: rgba(246,241,234,0.7); font-size: 14px;
        }
        .seroz-visual-caption {
          margin-top: 14px;
          font-size: 12px;
          color: #7a7670;
          letter-spacing: 0.01em;
        }
        .seroz-overview {
          margin-top: 64px;
          padding-top: 32px;
          border-top: 1px solid rgba(20,20,18,0.1);
          display: grid;
          grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr);
          gap: 48px;
          align-items: start;
        }
        .seroz-cap-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 20px;
        }
        .seroz-cap-card {
          padding: 28px 24px;
          background: rgba(255,255,255,0.46);
          border: 1px solid rgba(255,255,255,0.72);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          box-shadow: 0 10px 28px rgba(20,20,18,0.05);
          border-radius: 2px;
          min-height: 240px;
        }
        .seroz-cap-icon {
          width: 44px; height: 44px; display: inline-flex; align-items: center; justify-content: center;
          border: 1px solid rgba(20,20,18,0.1); background: rgba(246,241,234,0.7); color: #141412;
          margin-bottom: 24px;
        }
        .seroz-cap-title {
          font-family: var(--serif);
          font-size: 28px;
          line-height: 1.1;
          color: #141412;
          letter-spacing: -0.02em;
          margin-bottom: 12px;
        }
        .seroz-cap-text {
          font-size: 13px;
          line-height: 1.85;
          color: #5f5c56;
        }
        .seroz-stack {
          margin-top: 56px;
          padding: 30px 0 0;
          border-top: 1px solid rgba(20,20,18,0.1);
          display: flex;
          justify-content: space-between;
          gap: 32px;
          align-items: flex-end;
          flex-wrap: wrap;
        }
        .seroz-stack-tags { display: flex; flex-wrap: wrap; gap: 10px; }
        .seroz-stack-tag {
          padding: 12px 18px;
          font-size: 12px;
          color: #141412;
          background: rgba(255,255,255,0.55);
          border: 1px solid rgba(20,20,18,0.1);
          border-radius: 1px;
        }
        @media (max-width: 1100px) {
          .seroz-cap-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
        }
        @media (max-width: 900px) {
          .seroz-overview { grid-template-columns: 1fr; gap: 24px; }
          .seroz-ui-body { grid-template-columns: 1fr; }
          .seroz-ui-sidebar { border-right: none; border-bottom: 1px solid rgba(246,241,234,0.08); display: flex; gap: 8px; flex-wrap: wrap; align-items: center; }
          .seroz-ui-side-label { width: 100%; margin-bottom: 8px; }
          .seroz-ui-side-item { margin-bottom: 0; }
        }
        @media (max-width: 640px) {
          .seroz-visual-inner { padding: 14px; }
          .seroz-ui-main { padding: 24px 20px; }
          .seroz-cap-grid { grid-template-columns: 1fr; }
          .seroz-cap-card { min-height: auto; }
        }
      `}</style>
    </PageTransition>
  )
}
