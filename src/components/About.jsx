import { glass, section } from '../styles'
import { Glyph, Reveal, SectionHeading } from './ui'
import { usePortfolio } from '../data/PortfolioContext'

export default function About() {
  const { portfolio } = usePortfolio()
  const { about, location } = portfolio

  return (
    <section id="about" aria-labelledby="about-title" className={section}>
      <SectionHeading id="about-title" kicker={portfolio.aboutKicker} title={about.title} description={about.description} />
      <div className="grid gap-5 md:grid-cols-[1.2fr_.8fr]">
        <Reveal className={`${glass} p-6 sm:p-9`}>
          <Glyph name="code" className="mb-4 size-7 text-accent" />
          <h3 className="text-2xl font-bold tracking-tight">{portfolio.aboutCardTitle}</h3>
          <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">{about.body}</p>
          <p className="mt-5 flex items-center gap-2 text-sm text-accent"><Glyph name="pin" className="size-4" /> {location}</p>
        </Reveal>
        <Reveal delay={0.08} className={`${glass} p-6 sm:p-8`}>
          <dl className="grid gap-5 text-sm leading-relaxed">
            {about.facts.map(({ label, value }, index) => (
              <div key={`${label}-${index}`}>
                <dt className="font-bold text-accent">{label}</dt>
                <dd className="mt-1 text-muted">{value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  )
}
