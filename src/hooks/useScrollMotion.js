import { useEffect, useState } from 'react'

/**
 * Tracks 2D reading progress (0..1) and drives subtle 2D scroll-reveal
 * transitions for [data-scroll-reveal] elements.
 */
export function useScrollMotion() {
  const [scrollProgress, setScrollProgress] = useState(0)

  useEffect(() => {
    const root = document.documentElement
    let rafId = null

    const updateProgress = () => {
      rafId = null
      const scrollTop = window.scrollY || window.pageYOffset || 0
      const maxScroll = Math.max(1, root.scrollHeight - window.innerHeight)
      setScrollProgress(Math.min(1, Math.max(0, scrollTop / maxScroll)))
    }

    const handleScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updateProgress)
      }
    }

    updateProgress()
    window.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('resize', handleScroll, { passive: true })

    return () => {
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('resize', handleScroll)
      if (rafId !== null) window.cancelAnimationFrame(rafId)
    }
  }, [])

  useEffect(() => {
    const targets = Array.from(document.querySelectorAll('[data-scroll-reveal]'))
    if (!targets.length) return undefined

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      targets.forEach((el) => el.classList.add('is-in-view'))
      return undefined
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in-view')
          } else {
            entry.target.classList.remove('is-in-view')
          }
        })
      },
      {
        threshold: 0.06,
        rootMargin: '0px 0px -32px 0px',
      }
    )

    targets.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return { scrollProgress }
}
