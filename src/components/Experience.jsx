import { useRef, useState } from 'react'
import { glass, section } from '../styles'
import { SectionHeading } from './ui'
import { usePortfolio } from '../data/PortfolioContext'

export default function Experience() {
  const { portfolio } = usePortfolio()
  const experience = portfolio.experience
  const [activeExperience, setActiveExperience] = useState(() => Math.max(0, Math.min(1, experience.length - 1)))
  const selectedExperience = Math.min(activeExperience, Math.max(0, experience.length - 1))
  const tabRefs = useRef([])

  function handleTabKeyDown(event, index) {
    let nextIndex

    switch (event.key) {
      case 'ArrowDown':
      case 'ArrowRight':
        nextIndex = (index + 1) % experience.length
        break
      case 'ArrowUp':
      case 'ArrowLeft':
        nextIndex = (index - 1 + experience.length) % experience.length
        break
      case 'Home':
        nextIndex = 0
        break
      case 'End':
        nextIndex = experience.length - 1
        break
      default:
        return
    }

    event.preventDefault()
    setActiveExperience(nextIndex)
    tabRefs.current[nextIndex]?.focus()
  }

  return (
    <section id="experience" aria-labelledby="experience-title" className={section}>
      <SectionHeading id="experience-title" kicker={portfolio.experienceKicker} title={portfolio.experienceTitle} description={portfolio.experienceDescription} />
      <div className="career-layout mx-auto grid w-full gap-5 md:grid-cols-[minmax(14rem,.72fr)_minmax(0,1.55fr)] md:gap-8">
        <div role="tablist" aria-label="Career experience" aria-orientation="vertical" className="flex flex-col gap-2">
          {experience.map(({ company, dates }, index) => {
            const isSelected = index === selectedExperience

            return (
              <button
                key={company}
                ref={(element) => { tabRefs.current[index] = element }}
                id={`experience-tab-${index}`}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-controls={`experience-panel-${index}`}
                tabIndex={isSelected ? 0 : -1}
                onClick={() => setActiveExperience(index)}
                onKeyDown={(event) => handleTabKeyDown(event, index)}
                className={`min-h-20 cursor-pointer border-l-2 px-5 py-4 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                  isSelected
                    ? 'border-accent bg-violet-400/10'
                    : 'border-line hover:border-violet-300/60 hover:bg-panel/45'
                }`}
              >
                <span className="block text-base leading-tight font-bold text-ink sm:text-lg">{company.replace(/ (Pvt Ltd|Limited)$/, '')}</span>
                <span className="mt-2 block text-sm leading-relaxed text-muted sm:text-base">{dates}</span>
              </button>
            )
          })}
        </div>

        {experience.length > 0 && experience.map(({ role, company, dates, details }, index) => {
          const isSelected = index === selectedExperience

          return (
            <div
              key={company}
              id={`experience-panel-${index}`}
              role="tabpanel"
              aria-labelledby={`experience-tab-${index}`}
              tabIndex={0}
              hidden={!isSelected}
              className={`${glass} min-h-72 p-6 outline-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent sm:p-8 lg:p-10`}
            >
              <h3 className="text-[clamp(1.6rem,2.8vw,2.35rem)] leading-tight font-bold tracking-[-.05em]">{role}</h3>
              <p className="mt-3 text-sm leading-relaxed font-semibold text-accent sm:text-base">{company} · {dates}</p>
              <ul className="mt-5 list-disc space-y-3 pl-5 text-sm leading-relaxed text-muted marker:text-accent sm:text-base">
                {details.map((detail) => <li key={detail}>{detail}</li>)}
              </ul>
            </div>
          )
        })}
      </div>
    </section>
  )
}
