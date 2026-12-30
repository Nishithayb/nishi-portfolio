import ProjectArt from './ProjectArt'
import { CloseButton } from './ui'
import { usePortfolio } from '../data/PortfolioContext'

export default function ProjectDialog({ ref, project, onClose }) {
  const { resolveAsset } = usePortfolio()

  return (
    <dialog ref={ref} onClose={onClose} aria-labelledby="project-title" className="fixed inset-0 m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-[660px] overflow-auto rounded-xl border border-line bg-panel text-ink backdrop:bg-black/75">
      <div className="flex items-center justify-between gap-4 px-5 py-3 sm:px-7">
        <p className="text-sm font-semibold text-accent">Project {project.number}</p>
        <CloseButton label="Close project" onClick={() => ref.current?.close()} />
      </div>
      <div className="aspect-[600/352]">
        <ProjectArt name={project.name} art={project.art} imageUrl={resolveAsset(project.imageUrl)} />
      </div>
      <div className="p-5 sm:p-7">
        <h2 id="project-title" className="text-4xl font-extrabold tracking-[-.07em]">{project.name}</h2>
        <p className="mt-3 text-base font-bold">{project.summary}</p>
        <p className="mt-2 text-base leading-relaxed text-muted">{project.description}</p>
        <ul className="mt-4 flex flex-wrap gap-2">
          {project.tools.map((tool) => (
            <li key={tool} className="rounded-full border border-line px-3 py-1.5 text-sm font-semibold">{tool}</li>
          ))}
        </ul>
      </div>
    </dialog>
  )
}
