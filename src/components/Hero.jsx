import { ArrowRight, Download, Mail } from 'lucide-react'
import { personalInfo } from '../data/portfolioData'
import { useTypingEffect } from '../hooks/useTypingEffect'
import ProfilePhoto from './ProfilePhoto'
import { GitHubIcon, LinkedInIcon } from './SocialIcons'

export default function Hero({ isSwitching, onNavigate, onDownloadResume, isCheckingResume }) {
  const { text: typedRole, prefersReducedMotion } = useTypingEffect(personalInfo.rolesForTyping)

  return (
    <section
      id="home"
      className={`section hero-section${isSwitching ? ' is-module-entering' : ''}`}
      aria-labelledby="hero-heading"
    >
      <div className="container hero-grid">
        <div className="hero-content">
          <div className="status-pill">
            <span className="status-dot" aria-hidden="true" />
            <span>
              {personalInfo.academicYear} {personalInfo.department} • {personalInfo.college}
            </span>
          </div>

          <h1 id="hero-heading" className="hero-title">
            {personalInfo.fullName}
          </h1>

          <div className="hero-roles">
            <p className="hero-typing-line" aria-live="polite">
              <span>{prefersReducedMotion ? personalInfo.primaryRole : typedRole}</span>
              {!prefersReducedMotion && <span className="typing-cursor" aria-hidden="true" />}
            </p>
            <p className="hero-tagline">{personalInfo.tagline}</p>
          </div>

          <p className="hero-description">{personalInfo.heroIntro}</p>

          <div className="hero-cta-group">
            <a
              href="#projects"
              className="btn btn-primary"
              onClick={(event) => onNavigate('projects', event)}
            >
              <span>View Projects</span>
              <ArrowRight size={17} aria-hidden="true" />
            </a>

            <a
              href="#contact"
              className="btn btn-secondary"
              onClick={(event) => onNavigate('contact', event)}
            >
              <Mail size={17} aria-hidden="true" />
              <span>Contact Me</span>
            </a>

            <button
              type="button"
              className="btn btn-ghost"
              onClick={onDownloadResume}
              disabled={isCheckingResume}
            >
              <Download size={16} aria-hidden="true" />
              <span>{isCheckingResume ? 'Checking...' : 'Download Resume'}</span>
            </button>
          </div>

          <div className="hero-social-row">
            <span className="hero-social-label">Connect:</span>
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="icon-btn"
              aria-label="GitHub profile of SANTHOSH KUMAR"
              title="GitHub"
            >
              <GitHubIcon size={19} />
            </a>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="icon-btn"
              aria-label="LinkedIn profile of SANTHOSH KUMAR"
              title="LinkedIn"
            >
              <LinkedInIcon size={19} />
            </a>
            <a
              href={`mailto:${personalInfo.email}`}
              className="icon-btn"
              aria-label="Send email to SANTHOSH KUMAR"
              title={personalInfo.email}
            >
              <Mail size={19} aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="hero-visual">
          <ProfilePhoto variant="hero" />
        </div>
      </div>
    </section>
  )
}
