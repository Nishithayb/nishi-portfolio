import { useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { ease } from '../styles'
import { Glyph } from './ui'
import { usePortfolio } from '../data/PortfolioContext'

const badges = [
  ['stack', '-top-3 -right-3 text-blue-200'],
  ['code', 'right-[-.85rem] bottom-[20%] text-cyan-200'],
  ['terminal', '-bottom-3 -left-3 text-violet-200'],
]

export default function ProfileArt() {
  const reduce = useReducedMotion()
  const [imageFailed, setImageFailed] = useState(false)
  const { portfolio, resolveAsset } = usePortfolio()
  const portraitUrl = resolveAsset(portfolio.portraitUrl)

  useEffect(() => {
    setImageFailed(false)
  }, [portraitUrl])

  return (
    <motion.div initial={reduce ? false : { y: 14, scale: 0.94 }} animate={{ y: 0, scale: 1 }} transition={{ duration: reduce ? 0 : 0.9, delay: reduce ? 0 : 0.15, ease }} className="relative isolate mx-auto aspect-[4/5] w-[calc(100%-2rem)] max-w-[350px]">
      <div className="absolute inset-0 -z-10 rounded-[2rem] bg-gradient-to-br from-violet-600 via-blue-600 to-cyan-400 opacity-50 blur-[48px]" />
      <div className="grid h-full place-items-center overflow-hidden rounded-[1.7rem] bg-gradient-to-br from-violet-400 via-indigo-500 to-cyan-300 p-px">
        <div className="relative grid size-full place-items-center overflow-hidden rounded-[1.65rem] bg-[#12142e] bg-[radial-gradient(ellipse_at_28%_18%,#4a2c78,transparent_69%),radial-gradient(ellipse_at_90%_80%,#174b73,transparent_72%)]">
          {!portraitUrl || imageFailed ? (
            <span aria-hidden="true" className="bg-gradient-to-br from-white via-violet-200 to-cyan-200 bg-clip-text pr-[.08em] text-[clamp(4.6rem,13vw,8.5rem)] leading-none font-extrabold tracking-[-.11em] text-transparent">NY</span>
          ) : (
            <img src={portraitUrl} alt={`Portrait of ${portfolio.name}`} width={960} height={1280} fetchPriority="high" onError={() => setImageFailed(true)} className="absolute inset-0 size-full object-cover object-[center_70%]" />
          )}
          <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-canvas/95 to-transparent" />
          <span aria-hidden="true" className="absolute inset-x-4 bottom-6 text-center text-xs font-semibold tracking-[.25em] text-ink uppercase">{portfolio.hero.subtitle}</span>
        </div>
      </div>
      {badges.map(([name, position], i) => (
        <motion.span key={name} initial={reduce ? false : { y: 10 }} animate={{ y: reduce ? 0 : [10, -5, 0] }} transition={{ duration: reduce ? 0 : 1.1, delay: reduce ? 0 : 0.24 + i * 0.11, ease }} className={`absolute grid size-12 place-items-center rounded-2xl border border-violet-300/30 bg-panel/95 shadow-[0_8px_32px_#050816a0] ${position}`}>
          <Glyph name={name} />
        </motion.span>
      ))}
    </motion.div>
  )
}
