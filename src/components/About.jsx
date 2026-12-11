import { BookOpen, Code2, Cpu, Download, GraduationCap, Lightbulb, Workflow } from 'lucide-react'
import { aboutContent, personalInfo } from '../data/portfolioData'
import { useRevealOnScroll } from '../hooks/useRevealOnScroll'
import ProfilePhoto from './ProfilePhoto'

const highlightIcons = [GraduationCap, BookOpen, Code2, Workflow, Lightbulb]

export default function About({ isSwitching, onDownloadResume, isCheckingResume }) {
  const { ref, isVisible } = useRevealOnScroll()

  return (
    <section
      id="about"
      ref={ref}
      className={`section reveal${isVisible ? ' is-visible' : ''}${isSwitching ? ' is-module-entering' : ''}`}
      aria-labelledby="about-heading"
    >
      <div className="container">
        <header className="section-header" data-scroll-reveal>
          <span className="section-eyebrow">About Me</span>
          <h2 id="about-heading" className="section-title">
            Computer Science student building practical software &amp; automation
          </h2>
          <p className="section-subtitle">
            Developing a strong foundation in programming, web development, and n8n workflow automation.
          </p>
        </header>

        <div className="about-grid">
          <div className="about-main-col">
            <article className="surface-card about-story-card" data-scroll-reveal style={{ '--reveal-delay': '60ms' }}>
              <div className="about-intro-header">
                <ProfilePhoto variant="about" />
                <div className="about-intro-meta">
                  <h3 className="about-author-name">{personalInfo.fullName}</h3>
                  <p className="about-author-role">{personalInfo.primaryRole} • {personalInfo.specialization}</p>
                  <p className="about-author-meta">
                    {personalInfo.academicYear} {personalInfo.department} at {personalInfo.college}
                  </p>
                </div>
              </div>

              <div className="about-paragraphs">
                {aboutContent.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>

              <div className="about-attribution">
                <span className="about-location-note">{personalInfo.location}</span>
                <button
                  type="button"
                  className="btn btn-ghost btn-sm"
                  onClick={onDownloadResume}
                  disabled={isCheckingResume}
                >
                  <Download size={15} aria-hidden="true" />
                  <span>{isCheckingResume ? 'Checking...' : 'Download Resume'}</span>
                </button>
              </div>
            </article>
          </div>

          <aside className="about-sidebar" aria-label="Academic details and key focus areas">
            <div className="surface-card academic-card" data-scroll-reveal style={{ '--reveal-delay': '110ms' }}>
              <h3 className="card-heading-sm">
                <Cpu size={18} aria-hidden="true" />
                <span>Academic Profile</span>
              </h3>
              <dl className="academic-meta-list">
                <div className="academic-meta-item">
                  <dt className="academic-meta-label">Name</dt>
                  <dd className="academic-meta-value">{personalInfo.fullName}</dd>
                </div>
                <div className="academic-meta-item">
                  <dt className="academic-meta-label">Institution</dt>
                  <dd className="academic-meta-value">{personalInfo.college}</dd>
                </div>
                <div className="academic-meta-item">
                  <dt className="academic-meta-label">Department</dt>
                  <dd className="academic-meta-value">{personalInfo.department}</dd>
                </div>
                <div className="academic-meta-item">
                  <dt className="academic-meta-label">Academic Year</dt>
                  <dd className="academic-meta-value">{personalInfo.academicYear}</dd>
                </div>
                <div className="academic-meta-item">
                  <dt className="academic-meta-label">Location</dt>
                  <dd className="academic-meta-value">{personalInfo.location}</dd>
                </div>
              </dl>
            </div>

            <div className="surface-card highlights-card" data-scroll-reveal style={{ '--reveal-delay': '160ms' }}>
              <h3 className="card-heading-sm">
                <Lightbulb size={18} aria-hidden="true" />
                <span>Learning Journey &amp; Focus</span>
              </h3>
              <div className="highlights-list">
                {aboutContent.highlights.map((item, idx) => {
                  const Icon = highlightIcons[idx % highlightIcons.length]
                  return (
                    <div key={item.title} className="highlight-item">
                      <div className="highlight-title">
                        <Icon size={16} aria-hidden="true" />
                        <span>{item.title}</span>
                      </div>
                      <p className="highlight-desc">{item.detail}</p>
                    </div>
                  )
                })}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  )
}
