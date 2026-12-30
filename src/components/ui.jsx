import { motion, useReducedMotion } from 'motion/react'
import { ease, gradientText } from '../styles'

export function Reveal({ children, className, delay = 0 }) {
  const reduce = useReducedMotion()
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { y: 15 }}
      whileInView={{ y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: reduce ? 0 : 0.7, delay: reduce ? 0 : delay, ease }}
    >
      {children}
    </motion.div>
  )
}

export function Arrow({ diagonal = false, className = '' }) {
  return (
    <svg aria-hidden="true" className={className} width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">
      <path d={diagonal ? 'M6 18 18 6M7 6h11v11' : 'M4 12h15m-6-6 6 6-6 6'} />
    </svg>
  )
}

const glyphs = {
  spark: 'M12 2l2.6 7.4L22 12l-7.4 2.6L12 22l-2.6-7.4L2 12l7.4-2.6L12 2Z',
  code: 'm8 6-6 6 6 6m8-12 6 6-6 6m-2-15-4 18',
  stack: 'm12 3 9 5-9 5-9-5 9-5Zm-9 9 9 5 9-5M3 16l9 5 9-5',
  data: 'M4 6c0-4 16-4 16 0v12c0 4-16 4-16 0V6Zm0 0c0 4 16 4 16 0M4 12c0 4 16 4 16 0',
  terminal: 'M3 5h18v14H3zM6 9l3 3-3 3m6 0h5',
  shield: 'm12 3 8 3v6c0 5-5 8-8 9-3-1-8-4-8-9V6l8-3Zm-4 9 3 3 5-6',
  mail: 'M3 5h18v14H3zM3 7l9 6 9-6',
  pin: 'M20 10c0 6-8 11-8 11S4 16 4 10a8 8 0 1 1 16 0Zm-8 3a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z',
}

export function Glyph({ name = 'spark', className = 'size-5' }) {
  return (
    <svg aria-hidden="true" className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">
      <path d={glyphs[name] || glyphs.spark} />
    </svg>
  )
}

export function CloseButton({ label, onClick }) {
  return (
    <button type="button" autoFocus onClick={onClick} aria-label={label} className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-full border border-line hover:border-accent hover:text-accent">
      <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.7">
        <path d="m6 6 12 12M18 6 6 18" />
      </svg>
    </button>
  )
}

export function SectionHeading({ id, kicker, title, description }) {
  return (
    <Reveal className="mx-auto mb-9 max-w-2xl text-center sm:mb-12">
      <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-violet-400/25 bg-violet-400/10 px-3 py-1.5 text-xs font-semibold text-accent">
        <Glyph className="size-3.5" />
        {kicker}
      </p>
      <h2 id={id} tabIndex={-1} className={`${gradientText} pb-1 text-[clamp(2.1rem,5.1vw,3.65rem)] leading-tight font-bold tracking-[-.055em] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent`}>
        {title}
      </h2>
      <p className="mt-3 text-base leading-relaxed text-muted sm:text-lg">{description}</p>
    </Reveal>
  )
}
