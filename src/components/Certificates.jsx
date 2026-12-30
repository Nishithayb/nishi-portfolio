import { motion, useReducedMotion } from 'motion/react'
import { Award, ArrowRight, Eye, LayoutGrid } from 'lucide-react'
import { usePortfolio } from '../data/PortfolioContext'
import { primary, section } from '../styles'
import { Reveal, SectionHeading } from './ui'

function CertificateAction({ title, url }) {
  const className = 'mt-auto block w-full rounded-full bg-gradient-to-r from-violet-500 via-purple-500 to-blue-500 p-px shadow-[0_0_16px_#7c3aed35] transition-shadow duration-300 hover:shadow-[0_0_24px_#7c3aed70]'
  const content = (
    <span className="flex min-h-11 items-center justify-between gap-3 rounded-full bg-[#0c1024] px-4 text-sm font-semibold text-ink transition-colors group-hover:bg-[#211747]">
      <Eye aria-hidden="true" className="size-4 shrink-0" />
      <span className="flex-1 text-center">View Certificate</span>
      <ArrowRight aria-hidden="true" className="size-4 shrink-0" />
    </span>
  )

  if (!url) {
    return (
      <button type="button" disabled title={`Add a link for ${title} to enable this button`} className={`${className} cursor-not-allowed opacity-45`}>
        {content}
      </button>
    )
  }

  return (
    <a href={url} target="_blank" rel="noopener noreferrer" className={`${className} group focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent`}>
      {content}
    </a>
  )
}

export default function Certificates() {
  const reduceMotion = useReducedMotion()
  const { portfolio, resolveAsset } = usePortfolio()
  const { certificates } = portfolio

  return (
    <section id="certificates" aria-labelledby="certificates-title" className={section}>
      <SectionHeading
        id="certificates-title"
        kicker={portfolio.certificatesKicker}
        title={portfolio.certificatesTitle}
        description={portfolio.certificatesDescription}
      />
      <div id="certificate-list" className="mx-auto grid w-full max-w-[1050px] gap-6 sm:grid-cols-2 xl:grid-cols-3">
        {certificates.map(({ title, issuer, year, logoUrl, url }, index) => (
          <Reveal key={title} delay={index * 0.05} className="h-full">
            <motion.article
              whileHover={reduceMotion ? undefined : { y: -5, scale: 1.01 }}
              transition={{ type: 'spring', stiffness: 300, damping: 24 }}
              className="group relative h-[344px] w-full rounded-3xl bg-gradient-to-br from-violet-500/80 via-violet-400/25 to-blue-500/80 p-px shadow-[0_14px_38px_#0008] transition-shadow duration-300 hover:shadow-[0_0_30px_#7c3aed44]"
            >
              <div className="relative flex h-full flex-col overflow-hidden rounded-[23px] bg-gradient-to-br from-[#19172f] via-[#12162a] to-[#0b1021] p-7">
                <span aria-hidden="true" className="pointer-events-none absolute -left-10 -top-10 size-36 rounded-full bg-violet-600/20 blur-3xl" />
                <span aria-hidden="true" className="pointer-events-none absolute -bottom-16 -right-12 size-40 rounded-full bg-blue-600/20 blur-3xl" />
                <div className="relative z-10 flex h-[75px] items-center justify-between gap-4">
                  <div className="flex h-[75px] w-[150px] shrink-0 items-center justify-center overflow-hidden rounded-[14px] bg-white p-3">
                    <img src={resolveAsset(logoUrl)} alt={`${issuer} logo`} loading="lazy" className="h-full w-full object-contain" />
                  </div>
                  <span aria-hidden="true" className="grid size-11 shrink-0 place-items-center rounded-full border border-violet-400/55 bg-violet-400/10 text-violet-200 shadow-[0_0_18px_#8b5cf644]">
                    <Award aria-hidden="true" className="size-5" />
                  </span>
                </div>
                <div className="relative z-10 mt-5 flex flex-1 flex-col">
                  <h3 className="min-h-[72px] text-lg leading-snug font-bold text-white">{title}</h3>
                  <p className="mt-2 min-h-10 text-sm text-muted">{year}<span className="mx-2 text-line">|</span>{issuer}</p>
                  <CertificateAction title={title} url={resolveAsset(url)} />
                </div>
              </div>
            </motion.article>
          </Reveal>
        ))}
      </div>
      <div className="mt-10 flex items-center justify-center gap-5">
        <span aria-hidden="true" className="h-px flex-1 bg-gradient-to-r from-transparent via-violet-400/40 to-violet-400/40" />
        <a href="#certificate-list" className={primary}>
          <LayoutGrid aria-hidden="true" className="size-4" />
          View All Certificates
          <ArrowRight aria-hidden="true" className="size-4" />
        </a>
        <span aria-hidden="true" className="h-px flex-1 bg-gradient-to-l from-transparent via-violet-400/40 to-violet-400/40" />
      </div>
    </section>
  )
}