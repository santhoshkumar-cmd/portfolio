import { useCallback, useEffect, useRef, useState } from 'react'

/**
 * Handles smooth navigation between portfolio modules and triggers
 * a brief entrance transition on the destination section.
 */
export function useSectionNavigation() {
  const [switchingSection, setSwitchingSection] = useState(null)
  const timeoutRef = useRef(null)
  const rafRef = useRef(null)

  useEffect(() => {
    return () => {
      if (timeoutRef.current) window.clearTimeout(timeoutRef.current)
      if (rafRef.current) window.cancelAnimationFrame(rafRef.current)
    }
  }, [])

  const navigateToSection = useCallback((sectionId, event) => {
    if (event) {
      event.preventDefault()
    }

    const target = document.getElementById(sectionId)
    if (!target) return

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const header = document.querySelector('.site-header')
    const navOffset = (header ? header.getBoundingClientRect().height : 74) + 16
    const targetTop = Math.max(0, target.getBoundingClientRect().top + window.scrollY - navOffset)

    window.scrollTo({
      top: targetTop,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    })

    if (window.location.hash !== `#${sectionId}`) {
      window.history.replaceState(null, '', `#${sectionId}`)
    }

    if (prefersReducedMotion) return

    if (timeoutRef.current) window.clearTimeout(timeoutRef.current)
    if (rafRef.current) window.cancelAnimationFrame(rafRef.current)

    // Clear first so consecutive switches cleanly re-trigger CSS keyframes
    setSwitchingSection(null)
    rafRef.current = window.requestAnimationFrame(() => {
      setSwitchingSection(sectionId)
      timeoutRef.current = window.setTimeout(() => {
        setSwitchingSection(null)
      }, 760)
    })
  }, [])

  return { switchingSection, navigateToSection }
}
