import { useState } from 'react'
import { primary, secondary } from '../styles'
import { CloseButton } from './ui'

export default function ResumeDialog({ ref, onClose, resumeUrl, resumePreviewUrl, name }) {
  const [zoomed, setZoomed] = useState(false)
  const [previewFailed, setPreviewFailed] = useState(false)

  function handleClose() {
    setZoomed(false)
    onClose()
  }

  return (
    <dialog ref={ref} onClose={handleClose} aria-labelledby="resume-title" className="fixed inset-0 m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-[850px] overflow-auto rounded-2xl border border-line bg-panel text-ink backdrop:bg-black/75">
      <div className="sticky top-0 z-10 flex flex-wrap items-center justify-between gap-2 border-b border-line bg-panel px-4 py-3 sm:px-5">
        <h2 id="resume-title" className="mr-auto text-lg font-bold">{name} — Resume</h2>
        <CloseButton label="Close resume" onClick={() => ref.current?.close()} />
        <div className="flex w-full flex-wrap gap-2">
          <a href={resumeUrl} download="Nishitha_Y_Resume.pdf" className={primary}>Download PDF</a>
          {!previewFailed && (
            <button type="button" onClick={() => setZoomed(!zoomed)} className={`${secondary} cursor-pointer`}>
              {zoomed ? 'Fit to width' : 'Zoom in'}
            </button>
          )}
        </div>
      </div>
      {previewFailed ? (
        <p role="status" className="p-5 text-sm text-muted">The preview could not load. Use Download PDF to view the resume.</p>
      ) : (
        <div role="region" aria-label="Resume document preview" tabIndex={0} className="overflow-x-auto bg-canvas/65 p-3 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent sm:p-5">
          <img src={resumePreviewUrl} alt={`${name}’s one-page resume. Download the PDF for the original text.`} width={1273} height={1800} loading="lazy" onError={() => setPreviewFailed(true)} className={`mx-auto h-auto w-full rounded-sm bg-white ${zoomed ? 'min-w-[850px]' : ''}`} />
        </div>
      )}
    </dialog>
  )
}
