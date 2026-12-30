import { frame } from '../styles'
import { Arrow } from './ui'
import { usePortfolio } from '../data/PortfolioContext'

export default function Footer() {
  const { portfolio } = usePortfolio()

  return (
    <footer className="border-t border-line">
      <div className={`${frame} flex min-h-[72px] flex-wrap items-center justify-between gap-x-4 gap-y-1 text-sm text-muted`}>
        <p>© {new Date().getFullYear()} {portfolio.name}</p>
        <a href="#home" className="inline-flex min-h-11 items-center gap-2 hover:text-accent">{portfolio.footerBackLabel} <Arrow diagonal className="size-4 -rotate-45" /></a>
      </div>
    </footer>
  )
}
