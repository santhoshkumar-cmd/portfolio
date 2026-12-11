import { useEffect, useState } from 'react'

/**
 * Smoothly cycles through role phrases with typing/erasing effect,
 * automatically pausing when prefers-reduced-motion is enabled.
 */
export function useTypingEffect(phrases, options = {}) {
  const { typingSpeed = 70, deletingSpeed = 42, pauseMs = 1900 } = options
  const [phraseIndex, setPhraseIndex] = useState(0)
  const [text, setText] = useState(phrases[0] || '')
  const [isDeleting, setIsDeleting] = useState(false)
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    const handleChange = (event) => setPrefersReducedMotion(event.matches)
    mediaQuery.addEventListener('change', handleChange)
    return () => mediaQuery.removeEventListener('change', handleChange)
  }, [])

  useEffect(() => {
    if (!phrases.length || prefersReducedMotion) return undefined

    const currentPhrase = phrases[phraseIndex % phrases.length]

    if (!isDeleting && text === currentPhrase) {
      const pauseTimer = window.setTimeout(() => setIsDeleting(true), pauseMs)
      return () => window.clearTimeout(pauseTimer)
    }

    if (isDeleting && text === '') {
      const nextTimer = window.setTimeout(() => {
        setIsDeleting(false)
        setPhraseIndex((prev) => (prev + 1) % phrases.length)
      }, 120)
      return () => window.clearTimeout(nextTimer)
    }

    const delay = isDeleting ? deletingSpeed : typingSpeed
    const stepTimer = window.setTimeout(() => {
      const nextLength = text.length + (isDeleting ? -1 : 1)
      setText(currentPhrase.slice(0, nextLength))
    }, delay)

    return () => window.clearTimeout(stepTimer)
  }, [phrases, phraseIndex, text, isDeleting, prefersReducedMotion, typingSpeed, deletingSpeed, pauseMs])

  return {
    text: prefersReducedMotion ? phrases[0] || '' : text,
    prefersReducedMotion,
  }
}
