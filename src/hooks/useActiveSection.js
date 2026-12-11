import { useEffect, useState } from 'react'

/**
 * Tracks which portfolio section is currently active while scrolling.
 */
export function useActiveSection(sectionIds) {
  const [activeId, setActiveId] = useState(sectionIds[0] || 'home')

  useEffect(() => {
    if (!sectionIds.length) return undefined
    let rafId = null

    const resolveActiveSection = () => {
      rafId = null
      const scrollTop = window.scrollY || window.pageYOffset || 0
      const viewportHeight = window.innerHeight
      const docHeight = document.documentElement.scrollHeight

      // If near the bottom of the page, highlight the final section
      if (scrollTop + viewportHeight >= docHeight - 24) {
        setActiveId(sectionIds[sectionIds.length - 1])
        return
      }

      const probeY = scrollTop + viewportHeight * 0.34
      let current = sectionIds[0]

      for (const id of sectionIds) {
        const el = document.getElementById(id)
        if (!el) continue
        if (el.offsetTop <= probeY) {
          current = id
        }
      }

      setActiveId(current)
    }

    const handleScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(resolveActiveSection)
      }
    }

    resolveActiveSection()
    window.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('resize', handleScroll, { passive: true })

    return () => {
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('resize', handleScroll)
      if (rafId !== null) window.cancelAnimationFrame(rafId)
    }
  }, [sectionIds])

  return activeId
}
