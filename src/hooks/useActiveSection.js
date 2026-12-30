import { useEffect, useState } from 'react'
import { navigation } from '../data/portfolio'

// Tracks which section is being read, so the navbar can highlight it.
export default function useActiveSection() {
  const [active, setActive] = useState('#home')

  useEffect(() => {
    const sections = navigation.map(([, href]) => ({ href, element: document.getElementById(href.slice(1)) }))
    let frameId = 0

    function update() {
      frameId = 0
      const readingLine = Math.max(112, window.innerHeight * 0.34)
      let current = '#home'
      for (const { href, element } of sections) {
        if (element && element.getBoundingClientRect().top <= readingLine) current = href
      }
      if (window.scrollY > 0 && window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2) {
        current = '#contact'
      }
      setActive(current)
    }

    function schedule() {
      if (!frameId) frameId = window.requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      window.cancelAnimationFrame(frameId)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
    }
  }, [])

  return active
}
