import { glass, section } from '../styles'
import { Glyph, Reveal, SectionHeading } from './ui'
import { usePortfolio } from '../data/PortfolioContext'

export default function Skills() {
  const { portfolio } = usePortfolio()

  return (
    <section id="skills" aria-labelledby="skills-title" className={section}>
      <SectionHeading id="skills-title" kicker={portfolio.skillsKicker} title={portfolio.skillsTitle} description={portfolio.skillsDescription} />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {portfolio.skillGroups.map(({ title, icon, skills }, index) => (
          <Reveal key={title} delay={index * 0.05} className={`${glass} h-full p-6 transition-colors hover:border-violet-400/55`}>
            <div className="mb-5 flex items-center gap-3">
              <span className="grid size-11 shrink-0 place-items-center rounded-xl border border-violet-400/25 bg-violet-400/10 text-accent">
                <Glyph name={icon} />
              </span>
              <h3 className="text-lg font-bold">{title}</h3>
            </div>
            <ul className="flex flex-wrap gap-2">
              {skills.map((skill) => (
                <li key={skill} className="rounded-full border border-line bg-canvas/50 px-3 py-1 text-sm text-muted">{skill}</li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
