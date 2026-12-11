import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Download, Menu, X } from 'lucide-react'
import { navLinks, personalInfo } from '../data/portfolioData'

export default function Navbar({
  activeSection,
  scrollProgress = 0,
  onNavigate,
  onDownloadResume,
  isCheckingResume,
}) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [pillStyle, setPillStyle] = useState({ width: 0, left: 0, opacity: 0 })
  const navListRef = useRef(null)
  const linkRefs = useRef({})

  const updatePillPosition = useCallback(() => {
    const activeLink = linkRefs.current[activeSection]
    const listEl = navListRef.current
    if (!activeLink || !listEl) return

    setPillStyle({
      width: activeLink.offsetWidth,
      left: activeLink.offsetLeft,
      opacity: 1,
    })
  }, [activeSection])

  useLayoutEffect(() => {
    updatePillPosition()
  }, [updatePillPosition])

  useEffect(() => {
    window.addEventListener('resize', updatePillPosition)
    return () => window.removeEventListener('resize', updatePillPosition)
  }, [updatePillPosition])

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMobileOpen(false)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  const handleLinkClick = (event, sectionId) => {
    setMobileOpen(false)
    onNavigate(sectionId, event)
  }

  return (
    <header className="site-header">
      <nav className="container nav-inner" aria-label="Primary navigation">
        <a
          href="#home"
          className="brand-link"
          onClick={(event) => handleLinkClick(event, 'home')}
        >
          <span className="brand-mark" aria-hidden="true">
            {personalInfo.initials}
          </span>
          <span className="brand-text">
            <span className="brand-name">{personalInfo.fullName}</span>
            <span className="brand-role">CSE • Automation &amp; Software</span>
          </span>
        </a>

        <ul className="nav-links" ref={navListRef}>
          <li
            className="nav-active-pill"
            aria-hidden="true"
            style={{
              width: `${pillStyle.width}px`,
              transform: `translate3d(${pillStyle.left}px, 0, 0)`,
              opacity: pillStyle.opacity,
            }}
          />
          {navLinks.map((link) => {
            const isActive = activeSection === link.id
            return (
              <li key={link.id}>
                <a
                  ref={(el) => {
                    linkRefs.current[link.id] = el
                  }}
                  href={`#${link.id}`}
                  className={`nav-link${isActive ? ' is-active' : ''}`}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={(event) => handleLinkClick(event, link.id)}
                >
                  {link.label}
                </a>
              </li>
            )
          })}
        </ul>

        <div className="nav-actions">
          <button
            type="button"
            className="btn btn-ghost btn-sm btn-resume-desktop"
            onClick={onDownloadResume}
            disabled={isCheckingResume}
          >
            <Download size={15} aria-hidden="true" />
            <span>{isCheckingResume ? 'Checking...' : 'Download Resume'}</span>
          </button>

          <button
            type="button"
            className="mobile-menu-toggle"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <div id="mobile-navigation-drawer" className="mobile-drawer">
          <ul className="mobile-nav-list">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id
              return (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    className={`mobile-nav-link${isActive ? ' is-active' : ''}`}
                    aria-current={isActive ? 'page' : undefined}
                    onClick={(event) => handleLinkClick(event, link.id)}
                  >
                    {link.label}
                  </a>
                </li>
              )
            })}
          </ul>
          <button
            type="button"
            className="btn btn-ghost"
            style={{ width: '100%' }}
            onClick={() => {
              setMobileOpen(false)
              onDownloadResume()
            }}
            disabled={isCheckingResume}
          >
            <Download size={16} aria-hidden="true" />
            <span>{isCheckingResume ? 'Checking Resume...' : 'Download Resume'}</span>
          </button>
        </div>
      )}
      <div className="nav-scroll-progress-track" aria-hidden="true">
        <div
          className="nav-scroll-progress-fill"
          style={{ transform: `scaleX(${scrollProgress})` }}
        />
      </div>
    </header>
  )
}
