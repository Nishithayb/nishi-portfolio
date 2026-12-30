import { motion, useReducedMotion } from 'motion/react'
import { usePortfolio } from '../data/PortfolioContext'
import { ease, frame, gradientText, primary, secondary } from '../styles'
import ProfileArt from './ProfileArt'
import { Arrow, Glyph } from './ui'

export default function Hero() {
  const reduce = useReducedMotion()
  const { portfolio } = usePortfolio()
  const { name, location, email, hero } = portfolio
  const [firstName, ...lastNameParts] = name.split(' ')
  const lastName = lastNameParts.join(' ')
  const subtitle = hero.subtitle

  return (
    <section id="home" aria-labelledby="hero-title" className="relative isolate overflow-hidden">
      <div aria-hidden="true" className="absolute inset-0 -z-20 bg-[radial-gradient(ellipse_at_27%_45%,#271750,transparent_55%),radial-gradient(ellipse_at_80%_58%,#102858,transparent_52%)]" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(#aab2ed13_1px,transparent_1px),linear-gradient(90deg,#aab2ed13_1px,transparent_1px)] bg-size-[54px_54px] [mask-image:radial-gradient(ellipse_at_50%_45%,#000,transparent_78%)]" />

      <div className={`${frame} grid items-center gap-12 pt-31 pb-14 sm:pt-36 sm:pb-20 md:min-h-[min(800px,100svh)] md:grid-cols-[1.15fr_.85fr] lg:gap-16`}>
        <motion.div
          initial="hidden"
          animate="visible"
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: reduce ? 0 : 0.1 } },
          }}
        >
          <motion.div
            variants={{
              hidden: { y: reduce ? 0 : -10, opacity: reduce ? 1 : 0 },
              visible: { y: 0, opacity: 1 },
            }}
            transition={{ duration: reduce ? 0 : 0.65, ease }}
            className="mb-6"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-violet-400/25 bg-violet-400/10 px-3 py-1.5 text-xs font-medium text-accent">
              <motion.span
                className="size-2 rounded-full bg-accent"
                animate={reduce ? { opacity: 1 } : { opacity: [0.55, 1, 0.55], scale: [0.9, 1.12, 0.9] }}
                transition={{ duration: reduce ? 0 : 1.8, repeat: reduce ? 0 : Infinity, ease: 'easeInOut' }}
                style={{ boxShadow: '0 0 12px #c4a8ff' }}
              />
              {location}
            </span>
          </motion.div>

          <motion.h1
            id="hero-title"
            className="text-[clamp(3rem,8vw,6.2rem)] leading-[1.04] font-bold tracking-[-.07em]"
          >
            <motion.span
              variants={{
                hidden: { y: reduce ? 0 : 15, opacity: reduce ? 1 : 0 },
                visible: { y: 0, opacity: 1 },
              }}
              transition={{ duration: reduce ? 0 : 0.55, delay: reduce ? 0 : 0.1, ease }}
              className="mb-2 block text-xl font-normal tracking-normal text-muted sm:text-2xl"
            >
              {hero.greeting}
            </motion.span>
            <span className="block" aria-label={name}>
              {[firstName, lastName].filter(Boolean).map((word, wordIndex) => (
                <motion.span
                  key={word}
                  initial={reduce ? false : { y: 30, opacity: 0, filter: 'blur(4px)' }}
                  animate={{ y: 0, opacity: 1, filter: 'blur(0px)' }}
                  transition={{ duration: reduce ? 0 : 0.75, delay: reduce ? 0 : 0.18 + wordIndex * 0.12, ease }}
                  whileHover={reduce ? undefined : {
                    filter: 'brightness(1.12)',
                    backgroundPosition: '100% 50%',
                  }}
                  className={wordIndex === 0 ? `${gradientText} mr-[0.18em] inline-block bg-[length:160%_100%]` : 'inline-block'}
                >
                  {word}
                </motion.span>
              ))}
            </span>
          </motion.h1>

          <motion.p
            variants={{
              hidden: { y: reduce ? 0 : 12, opacity: reduce ? 1 : 0 },
              visible: { y: 0, opacity: 1 },
            }}
            transition={{ duration: reduce ? 0 : 0.55, delay: reduce ? 0 : 0.42, ease }}
            className="mt-4 inline-flex text-xl font-medium text-accent sm:text-2xl"
            aria-label={subtitle}
          >
            <span aria-hidden="true" className="inline-flex">
              {subtitle.split('').map((character, index) => (
                <motion.span
                  key={`${character}-${index}`}
                  initial={reduce ? false : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.01, delay: reduce ? 0 : 0.55 + index * 0.045 }}
                >
                  {character}
                </motion.span>
              ))}
            </span>
            <motion.span
              className="ml-1 inline-block text-cyan-200"
              aria-hidden="true"
              animate={{ opacity: reduce ? 1 : [1, 0, 1] }}
              transition={{ duration: reduce ? 0 : 0.8, repeat: reduce ? 0 : Infinity, repeatType: 'loop', ease: 'linear' }}
            >
              |
            </motion.span>
          </motion.p>

          <motion.p
            variants={{
              hidden: { y: reduce ? 0 : 15, opacity: reduce ? 1 : 0 },
              visible: { y: 0, opacity: 1 },
            }}
            transition={{ duration: reduce ? 0 : 0.7, delay: reduce ? 0 : 0.5, ease }}
            className="mt-5 max-w-[490px] text-base leading-[1.7] text-muted sm:text-lg"
          >
            {hero.bio}
          </motion.p>

          <motion.div
            variants={{
              hidden: { y: reduce ? 0 : 20, opacity: reduce ? 1 : 0 },
              visible: { y: 0, opacity: 1 },
            }}
            transition={{ type: 'spring', stiffness: 320, damping: 20, delay: reduce ? 0 : 0.62 }}
            className="mt-7 flex flex-wrap items-center gap-3"
          >
            <motion.a
              href="#work"
              className={primary}
              whileHover={reduce ? undefined : { scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: 'spring', stiffness: 420, damping: 22 }}
            >
              {hero.primaryAction}
              <motion.span
                className="inline-flex"
                whileHover={reduce ? undefined : { x: 3, y: -3 }}
                transition={{ type: 'spring', stiffness: 420, damping: 18 }}
              >
                <Arrow diagonal className="size-4" />
              </motion.span>
            </motion.a>
            <motion.a
              href="#contact"
              className={secondary}
              whileHover={reduce ? undefined : { scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: 'spring', stiffness: 420, damping: 22 }}
            >
              {hero.secondaryAction}
            </motion.a>
          </motion.div>

          <motion.a
            href={`mailto:${email}`}
            aria-label={`Email ${name}`}
            variants={{
              hidden: { y: reduce ? 0 : 12, opacity: reduce ? 1 : 0 },
              visible: { y: 0, opacity: 1 },
            }}
            transition={{ duration: reduce ? 0 : 0.5, delay: reduce ? 0 : 0.75, ease }}
            className="mt-6 grid size-11 place-items-center rounded-full border border-line bg-panel/60 text-accent transition-colors hover:border-accent hover:bg-panel"
          >
            <Glyph name="mail" />
          </motion.a>
        </motion.div>
        <ProfileArt />
      </div>

      <a href="#about" className="group mx-auto mb-4 flex min-h-11 w-fit items-center gap-2 rounded-full px-4 text-sm font-medium text-muted transition-colors hover:text-accent md:absolute md:inset-x-0 md:bottom-3 md:mb-0">
        Explore portfolio <Arrow className="size-4 rotate-90 motion-safe:transition-transform group-hover:motion-safe:translate-y-0.5" />
      </a>
    </section>
  )
}
