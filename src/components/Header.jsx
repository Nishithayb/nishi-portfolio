import { useRef, useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { navigation } from '../data/portfolio'
import useActiveSection from '../hooks/useActiveSection'
import { ease, frame, navLink, primary } from '../styles'
import { Arrow } from './ui'
import { usePortfolio } from '../data/PortfolioContext'

export default function Header({ onOpenResume }) {
  const { portfolio } = usePortfolio()
  const reduce = useReducedMotion()
  const activeSection = useActiveSection()
  const [menuOpen, setMenuOpen] = useState(false)
  const menuButton = useRef(null)

  function handleKeyDown(event) {
    if (event.key === 'Escape' && menuOpen) {
      setMenuOpen(false)
      menuButton.current?.focus()
    }
  }

  return (
    <header className="fixed inset-x-0 top-0 z-30" onKeyDown={handleKeyDown}>
      <div className={`${frame} py-3 sm:py-4`}>
        <div className="flex min-h-16 items-center justify-between gap-3 rounded-2xl border border-line bg-canvas/85 px-3 backdrop-blur-xl sm:px-5">
          <a href="#home" onClick={() => setMenuOpen(false)} className="inline-flex min-h-11 items-center gap-2.5 text-sm font-semibold" aria-label={`${portfolio.name}, home`} aria-current={activeSection === '#home' ? 'location' : undefined}>
            <span className="grid size-9 place-items-center rounded-lg bg-gradient-to-br from-[#7944d3] to-[#3156c5] text-base font-bold text-white">N</span>
            <span>{portfolio.name.split(' ')[0]}<span className="text-accent">.</span></span>
          </a>

          <nav aria-label="Main navigation" className="hidden items-center gap-1 md:flex">
            {navigation.map(([title, href]) => (
              <a key={href} href={href} aria-current={activeSection === href ? 'location' : undefined} className={navLink}>
                {title}
                {activeSection === href && (
                  <motion.span aria-hidden="true" layoutId={reduce ? undefined : 'active-section-line'} transition={{ duration: reduce ? 0 : 0.32, ease }} className="absolute inset-x-3 bottom-1 h-px bg-gradient-to-r from-violet-400 to-cyan-300" />
                )}
              </a>
            ))}
          </nav>

          <div className="hidden md:block">
            <button type="button" aria-haspopup="dialog" onClick={(event) => onOpenResume(event.currentTarget)} className={`${primary} cursor-pointer`}>
              Resume <Arrow diagonal className="size-4" />
            </button>
          </div>

          <button ref={menuButton} type="button" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen} aria-controls="mobile-nav" onClick={() => setMenuOpen(!menuOpen)} className="grid size-11 cursor-pointer place-items-center rounded-lg border border-line bg-panel md:hidden">
            <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round">
              <path d={menuOpen ? 'm6 6 12 12M18 6 6 18' : 'M4 6h16M4 12h16M4 18h16'} />
            </svg>
          </button>
        </div>

        <nav id="mobile-nav" aria-label="Mobile navigation" hidden={!menuOpen} className="mt-2 max-h-[calc(100dvh-6.5rem)] overflow-y-auto rounded-2xl border border-line bg-panel p-2 shadow-xl md:hidden">
          {navigation.map(([title, href]) => (
            <a
              key={href}
              href={href}
              aria-current={activeSection === href ? 'location' : undefined}
              onClick={() => {
                setMenuOpen(false)
                document.getElementById(`${href.slice(1)}-title`)?.focus({ preventScroll: true })
              }}
              className={`${navLink} flex`}
            >
              {title}
            </a>
          ))}
          <button
            type="button"
            aria-haspopup="dialog"
            onClick={() => {
              setMenuOpen(false)
              // The menu closes, so focus returns to the menu button afterwards.
              onOpenResume(menuButton.current)
            }}
            className={`${primary} mt-1 cursor-pointer`}
          >
            Resume <Arrow diagonal className="size-4" />
          </button>
        </nav>
      </div>
    </header>
  )
}
