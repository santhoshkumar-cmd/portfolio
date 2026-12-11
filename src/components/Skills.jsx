import { skillCategories } from '../data/portfolioData'
import { useRevealOnScroll } from '../hooks/useRevealOnScroll'
import TechIcon from './TechIcon'

export default function Skills({ isSwitching }) {
  const { ref, isVisible } = useRevealOnScroll()

  return (
    <section
      id="skills"
      ref={ref}
      className={`section reveal${isVisible ? ' is-visible' : ''}${isSwitching ? ' is-module-entering' : ''}`}
      aria-labelledby="skills-heading"
    >
      <div className="container">
        <header className="section-header" data-scroll-reveal>
          <span className="section-eyebrow">Skills</span>
          <h2 id="skills-heading" className="section-title">
            Technical Toolkit
          </h2>
          <p className="section-subtitle">
            Technologies and tools I use across programming coursework, web development, and workflow automation.
          </p>
        </header>

        <div className="skills-categories">
          {skillCategories.map((category, categoryIndex) => (
            <div
              key={category.id}
              className="surface-card skill-category-block"
              data-scroll-reveal
              style={{ '--reveal-delay': `${categoryIndex * 75}ms` }}
            >
              <div className="skill-category-header">
                <h3 className="skill-category-title">{category.title}</h3>
                <p className="skill-category-subtitle">{category.subtitle}</p>
              </div>

              <div className="skill-cards-grid">
                {category.skills.map((skill, skillIndex) => (
                  <div
                    key={skill.id}
                    className="skill-card"
                    data-scroll-reveal
                    style={{ '--reveal-delay': `${categoryIndex * 70 + skillIndex * 55}ms` }}
                  >
                    <div className="skill-icon-box">
                      <TechIcon id={skill.id} />
                    </div>
                    <div className="skill-info">
                      <h4 className="skill-name">{skill.name}</h4>
                      <p className="skill-tag">{skill.tag}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
