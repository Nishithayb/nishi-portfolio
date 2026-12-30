import { useState } from 'react'
import { glass, primary, secondary, section } from '../styles'
import { Arrow, Glyph, Reveal, SectionHeading } from './ui'
import { usePortfolio } from '../data/PortfolioContext'

export default function Contact() {
  const [copyStatus, setCopyStatus] = useState('')
  const { portfolio } = usePortfolio()
  const { email, location, contact } = portfolio

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email)
      setCopyStatus('Email copied')
    } catch {
      setCopyStatus('Copy unavailable. You can select the address above.')
    }
  }

  return (
    <section id="contact" aria-labelledby="contact-title" className={section}>
      <SectionHeading id="contact-title" kicker={contact.kicker} title={contact.title} description={contact.description} />
      <div className="mx-auto grid w-full gap-5 md:grid-cols-[.85fr_1.15fr]">
        <Reveal className={`${glass} p-6 sm:p-8`}>
          <h3 className="text-xl font-bold">{contact.infoTitle}</h3>
          <a href={`mailto:${email}`} className="mt-4 inline-flex min-h-11 items-center gap-2 text-sm text-accent hover:underline"><Glyph name="mail" className="size-5 shrink-0" />{email}</a>
          <p className="mt-2 flex items-center gap-2 text-sm text-muted"><Glyph name="pin" className="size-5" /> {location}</p>
          <div className="mt-4 flex flex-wrap gap-3">
            <a href={contact.github} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-line bg-panel/45 px-3 text-sm font-medium transition-colors hover:border-accent hover:text-accent">
              <svg aria-hidden="true" className="size-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.1c-3.1.68-3.75-1.32-3.75-1.32-.5-1.28-1.24-1.62-1.24-1.62-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15 1 1.7 2.6 1.21 3.23.93.1-.72.39-1.21.7-1.49-2.48-.28-5.09-1.24-5.09-5.52 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.06 1.14a10.65 10.65 0 0 1 5.56 0c2.12-1.44 3.06-1.14 3.06-1.14.61 1.54.23 2.68.11 2.96.72.78 1.15 1.78 1.15 3 0 4.29-2.61 5.23-5.1 5.51.4.35.75 1.03.75 2.07v3.07c0 .3.2.64.77.53A11.1 11.1 0 0 0 12 .9Z" />
              </svg>
              GitHub
            </a>
            <a href={contact.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-line bg-panel/45 px-3 text-sm font-medium transition-colors hover:border-accent hover:text-accent">
              <svg aria-hidden="true" className="size-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.13 1.45-2.13 2.94v5.67H9.35V9h3.41v1.56h.05c.47-.9 1.63-1.85 3.36-1.85 3.59 0 4.25 2.36 4.25 5.43v6.31ZM5.34 7.43a2.06 2.06 0 1 1 .01-4.13 2.06 2.06 0 0 1-.01 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.78C.8 0 0 .77 0 1.72v20.56C0 23.23.8 24 1.78 24h20.44c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0Z" />
              </svg>
              LinkedIn
            </a>
          </div>
        </Reveal>
        <Reveal delay={0.08} className={`${glass} p-6 sm:p-8`}>
          <h3 className="text-xl font-bold">{contact.messageTitle}</h3>
          <p className="mt-2 text-sm leading-relaxed text-muted">{contact.message}</p>
          <div className="mt-4 flex flex-wrap gap-3">
            <a href={`mailto:${email}`} className={primary}>Open email app <Arrow diagonal className="size-4" /></a>
            <button type="button" className={`${secondary} cursor-pointer`} onClick={copyEmail}>Copy email</button>
          </div>
          <p role="status" className="text-sm text-accent">{copyStatus}</p>
        </Reveal>
      </div>
    </section>
  )
}
