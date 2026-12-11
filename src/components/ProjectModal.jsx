import { useCallback, useEffect, useRef, useState } from 'react'
import { CheckCircle2, Globe2, X } from 'lucide-react'

export default function ProjectModal({ project, onClose }) {
  const closeButtonRef = useRef(null)
  const closeTimerRef = useRef(null)
  const [isClosing, setIsClosing] = useState(false)

  const handleClose = useCallback(() => {
    if (isClosing) return

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      onClose()
      return
    }

    setIsClosing(true)
    closeTimerRef.current = window.setTimeout(() => {
      onClose()
    }, 180)
  }, [isClosing, onClose])

  useEffect(() => {
    const previouslyFocused = document.activeElement
    closeButtonRef.current?.focus()

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        handleClose()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current)
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
      if (previouslyFocused instanceof HTMLElement) {
        previouslyFocused.focus()
      }
    }
  }, [handleClose])

  return (
    <div
      className={`modal-backdrop${isClosing ? ' is-closing' : ''}`}
      role="presentation"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          handleClose()
        }
      }}
    >
      <div
        className={`modal-panel${isClosing ? ' is-closing' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
      >
        <div className="modal-header">
          <div>
            <span className="project-category-badge">{project.category}</span>
            <h3 id="project-modal-title" className="modal-title">
              {project.title}
            </h3>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            className="modal-close-btn"
            onClick={handleClose}
            aria-label="Close project details"
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        <div className="modal-meta-grid">
          <div className="modal-meta-box">
            <span className="modal-meta-label">Category</span>
            <span className="modal-meta-value">{project.category}</span>
          </div>

          {project.course && (
            <div className="modal-meta-box">
              <span className="modal-meta-label">Course</span>
              <span className="modal-meta-value">{project.course}</span>
            </div>
          )}

          {project.academicYear && (
            <div className="modal-meta-box">
              <span className="modal-meta-label">Academic Year</span>
              <span className="modal-meta-value">{project.academicYear}</span>
            </div>
          )}

          {project.technology && (
            <div className="modal-meta-box">
              <span className="modal-meta-label">Technology</span>
              <span className="modal-meta-value">{project.technology}</span>
            </div>
          )}
        </div>

        <div className="modal-section">
          <h4 className="modal-section-title">Project Overview</h4>
          <p>{project.fullDescription}</p>
        </div>

        {project.sdgAlignment && project.sdgAlignment.length > 0 && (
          <div className="modal-section">
            <h4 className="modal-section-title">SDG Alignment</h4>
            <ul className="modal-list">
              {project.sdgAlignment.map((sdg) => (
                <li key={sdg} className="modal-list-item">
                  <Globe2 size={16} aria-hidden="true" />
                  <span>{sdg}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {project.sdgContributions && project.sdgContributions.length > 0 && (
          <div className="modal-section">
            <h4 className="modal-section-title">SDG Contributions</h4>
            <ul className="modal-list">
              {project.sdgContributions.map((item) => (
                <li key={item.code} className="modal-list-item">
                  <CheckCircle2 size={16} aria-hidden="true" />
                  <span>
                    <strong>{item.code}:</strong> {item.text}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {project.highlights && project.highlights.length > 0 && (
          <div className="modal-section">
            <h4 className="modal-section-title">Focus &amp; Highlights</h4>
            <ul className="modal-list">
              {project.highlights.map((highlight) => (
                <li key={highlight} className="modal-list-item">
                  <CheckCircle2 size={16} aria-hidden="true" />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="modal-footer">
          <span className="project-credit">Project Credit: {project.credit}</span>
          <button type="button" className="btn btn-secondary btn-sm" onClick={handleClose}>
            Close
          </button>
        </div>
      </div>
    </div>
  )
}
