import { section } from '../styles'
import ProjectArt from './ProjectArt'
import { Arrow, Glyph, Reveal } from './ui'
import { usePortfolio } from '../data/PortfolioContext'

const toolGlyphs = {
  Python: 'code',
  Plotly: 'data',
  Pandas: 'stack',
  SQLAlchemy: 'terminal',
  'Web development': 'code',
  Branding: 'spark',
}

export default function Projects({ onOpenProject }) {
  const { portfolio, resolveAsset } = usePortfolio()

  return (
    <section id="work" aria-labelledby="work-title" className={section}>
      <Reveal className="mb-7 border-b border-line pb-6 sm:mb-9">
        <h2 id="work-title" tabIndex={-1} className="text-[clamp(2.15rem,5.3vw,4rem)] leading-tight font-bold tracking-[-.06em] focus-visible:outline-2 focus-visible:outline-accent">{portfolio.projectsTitle}</h2>
      </Reveal>

      <div>
        {portfolio.projects.map((item, index) => {
          return (
            <Reveal key={item.name} delay={index * 0.09}>
              <article className="grid grid-cols-[3.25rem_minmax(0,1fr)] gap-x-4 gap-y-5 border-b border-line py-7 sm:grid-cols-[4rem_minmax(0,1fr)] sm:py-9 md:grid-cols-[5.5rem_minmax(0,1.15fr)_minmax(18rem,.85fr)] md:items-center md:gap-x-8 lg:gap-x-10">
                <p aria-hidden="true" className="bg-gradient-to-br from-violet-300 to-blue-400 bg-clip-text text-4xl leading-none font-bold tracking-[-.06em] text-transparent sm:text-5xl md:self-start md:pt-1">{item.number}</p>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <h3 className="text-[clamp(1.6rem,2.8vw,2.35rem)] leading-tight font-bold tracking-[-.05em]">{item.name}</h3>
                    <span className="rounded-full border border-violet-400/45 bg-violet-400/[0.06] px-3 py-1.5 text-xs text-violet-200">{item.type}</span>
                  </div>
                  <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted sm:text-base">{item.description}</p>
                  <ul className="mt-4 flex flex-wrap gap-2" aria-label="Project tools">
                    {item.tools.map((tool) => (
                      <li key={tool} className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-[#10152b]/75 px-3 py-1.5 text-xs text-ink sm:text-sm">
                        <Glyph name={toolGlyphs[tool] ?? 'spark'} className="size-3.5 shrink-0 text-violet-300" />
                        {tool}
                      </li>
                    ))}
                  </ul>
                  {item.url ? (
                    <a href={item.url} target="_blank" rel="noreferrer" aria-label={`View project: ${item.name}`} className="mt-3 inline-flex min-h-11 w-fit items-center gap-1.5 text-sm font-semibold text-violet-300 transition-colors hover:text-white">
                      {portfolio.projectActionLabel} <Arrow diagonal className="size-4" />
                    </a>
                  ) : (
                    <button type="button" aria-label={`View project: ${item.name}`} aria-haspopup="dialog" onClick={(event) => onOpenProject(index, event.currentTarget)} className="mt-3 inline-flex min-h-11 w-fit cursor-pointer items-center gap-1.5 text-sm font-semibold text-violet-300 transition-colors hover:text-white">
                      {portfolio.projectActionLabel} <Arrow diagonal className="size-4" />
                    </button>
                  )}
                </div>
                <div className="group relative col-span-2 aspect-[1.9/1] overflow-hidden rounded-2xl bg-gradient-to-br from-violet-500/80 via-indigo-500/30 to-blue-500/80 p-px shadow-[0_12px_36px_#0008] md:col-span-1 md:aspect-[600/352]">
                  <div className="relative h-full w-full overflow-hidden rounded-[15px] bg-[#080e20]">
                    <div className="absolute inset-0 motion-safe:transition-transform motion-safe:duration-500 group-hover:motion-safe:scale-[1.035]">
                      <ProjectArt name={item.name} art={item.art} imageUrl={resolveAsset(item.imageUrl)} />
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          )
        })}
      </div>
    </section>
  )
}
