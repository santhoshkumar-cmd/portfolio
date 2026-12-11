import { useMemo, useState } from 'react'
import About from './components/About'
import AnimatedBackground from './components/AnimatedBackground'
import Contact from './components/Contact'
import FloatingWhatsApp from './components/FloatingWhatsApp'
import Footer from './components/Footer'
import Hero from './components/Hero'
import Navbar from './components/Navbar'
import Projects from './components/Projects'
import ResumeStatusToast from './components/ResumeStatusToast'
import Skills from './components/Skills'
import { navLinks } from './data/portfolioData'
import { useActiveSection } from './hooks/useActiveSection'
import { useScrollMotion } from './hooks/useScrollMotion'
import { useSectionNavigation } from './hooks/useSectionNavigation'
import { attemptResumeDownload } from './utils/resumeDownload'

export default function App() {
  const sectionIds = useMemo(() => navLinks.map((link) => link.id), [])
  const activeSection = useActiveSection(sectionIds)
  const { scrollProgress } = useScrollMotion()
  const { switchingSection, navigateToSection } = useSectionNavigation()
  const [isCheckingResume, setIsCheckingResume] = useState(false)
  const [resumeStatus, setResumeStatus] = useState(null)

  const handleDownloadResume = async () => {
    setIsCheckingResume(true)
    const result = await attemptResumeDownload()
    setResumeStatus(result)
    setIsCheckingResume(false)
  }

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <AnimatedBackground />

      <div className="app-shell">
        <Navbar
          activeSection={activeSection}
          scrollProgress={scrollProgress}
          onNavigate={navigateToSection}
          onDownloadResume={handleDownloadResume}
          isCheckingResume={isCheckingResume}
        />

        <main id="main-content" className="main-content">
          <Hero
            isSwitching={switchingSection === 'home'}
            onNavigate={navigateToSection}
            onDownloadResume={handleDownloadResume}
            isCheckingResume={isCheckingResume}
          />
          <About
            isSwitching={switchingSection === 'about'}
            onDownloadResume={handleDownloadResume}
            isCheckingResume={isCheckingResume}
          />
          <Skills isSwitching={switchingSection === 'skills'} />
          <Projects isSwitching={switchingSection === 'projects'} />
          <Contact isSwitching={switchingSection === 'contact'} />
        </main>

        <Footer onNavigate={navigateToSection} />
      </div>

      <FloatingWhatsApp />
      <ResumeStatusToast status={resumeStatus} onDismiss={() => setResumeStatus(null)} />
    </>
  )
}
