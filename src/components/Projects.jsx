import { useState } from 'react'
import { ArrowUpRight, FolderGit2 } from 'lucide-react'
import { projectsData } from '../data/portfolioData'
import { useRevealOnScroll } from '../hooks/useRevealOnScroll'
import ProjectModal from './ProjectModal'
import ProjectPreview from './ProjectPreview'

export default function Projects({ isSwitching }) {
  const { ref, isVisible } = useRevealOnScroll()
  const [selectedProject, setSelectedProject] = useState(null)

  return (
    <section
      id="projects"
      ref={ref}
      className={`section reveal${isVisible ? ' is-visible' : ''}${isSwitching ? ' is-module-entering' : ''}`}
      aria-labelledby="projects-heading"
    >
      <div className="container">
        <header className="section-header" data-scroll-reveal>
          <span className="section-eyebrow">Projects</span>
          <h2 id="projects-heading" className="section-title">
            Academic &amp; Automation Work
          </h2>
          <p className="section-subtitle">
            Software engineering, Java desktop development, and n8n workflow automation projects from my academic and
            self-directed work.
          </p>
        </header>

        <div className="projects-grid">
          {projectsData.map((project, index) => (
            <article
              key={project.id}
              className="surface-card project-card"
              data-scroll-reveal
              style={{ '--reveal-delay': `${index * 80}ms` }}
            >
              <ProjectPreview type={project.previewType} title={project.title} />

              <div className="project-card-body">
                <div className="project-card-top">
                  <span className="project-category-badge">
                    <FolderGit2 size={13} aria-hidden="true" />
                    {project.category}
                  </span>
                  {project.academicYear && (
                    <span className="project-year-badge">{project.academicYear}</span>
                  )}
                </div>

                <h3 className="project-title">{project.title}</h3>

                {project.course ? (
                  <p className="project-course-line">{project.course}</p>
                ) : (
                  <p className="project-course-line">Technology: {project.technology}</p>
                )}

                <p className="project-desc">{project.shortDescription}</p>

                <div className="project-tags">
                  {project.technologies.map((tech) => (
                    <span key={tech} className="project-tag">
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="project-card-footer">
                  <span className="project-credit">By {project.credit}</span>
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm"
                    onClick={() => setSelectedProject(project)}
                  >
                    <span>View Details</span>
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {selectedProject && (
        <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      )}
    </section>
  )
}
