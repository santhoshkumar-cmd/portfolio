import { Mail } from 'lucide-react'
import { navLinks, personalInfo } from '../data/portfolioData'
import { GitHubIcon, LinkedInIcon } from './SocialIcons'

const CURRENT_YEAR = new Date().getFullYear()

export default function Footer({ onNavigate }) {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <span className="footer-name">{personalInfo.fullName}</span>
          <span className="footer-tagline">{personalInfo.tagline}</span>
          <span className="footer-sub">
            © {CURRENT_YEAR} {personalInfo.fullName} • {personalInfo.college}
          </span>
        </div>

        <nav className="footer-nav" aria-label="Footer navigation">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={(event) => onNavigate(link.id, event)}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="footer-socials">
          <a
            href={personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            className="icon-btn"
            aria-label="GitHub profile of SANTHOSH KUMAR"
          >
            <GitHubIcon size={18} />
          </a>
          <a
            href={personalInfo.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="icon-btn"
            aria-label="LinkedIn profile of SANTHOSH KUMAR"
          >
            <LinkedInIcon size={18} />
          </a>
          <a
            href={`mailto:${personalInfo.email}`}
            className="icon-btn"
            aria-label="Email SANTHOSH KUMAR"
          >
            <Mail size={18} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  )
}
