import { useRef, useState } from 'react'
import AdminPanel from './components/AdminPanel'
import About from './components/About'
import Certificates from './components/Certificates'
import Contact from './components/Contact'
import Experience from './components/Experience'
import Footer from './components/Footer'
import Header from './components/Header'
import Hero from './components/Hero'
import ProjectDialog from './components/ProjectDialog'
import Projects from './components/Projects'
import ResumeDialog from './components/ResumeDialog'
import Skills from './components/Skills'
import { PortfolioProvider, usePortfolio } from './data/PortfolioContext'

export default function App() {
  return (
    <PortfolioProvider>
      <AppContent />
    </PortfolioProvider>
  )
}

function AppContent() {
  const [activeProject, setActiveProject] = useState(0)
  const projectDialog = useRef(null)
  const resumeDialog = useRef(null)
  // Remember what opened each popup so focus can return to it on close.
  const projectTrigger = useRef(null)
  const resumeTrigger = useRef(null)
  const { portfolio, resolveAsset } = usePortfolio()
  const adminRoute = window.location.pathname.replace(/\/+$/, '').endsWith('/admin')

  if (adminRoute) return <AdminPanel />

  function openResume(trigger) {
    resumeTrigger.current = trigger
    resumeDialog.current?.showModal()
  }

  function openProject(index, trigger) {
    projectTrigger.current = trigger
    setActiveProject(index)
    projectDialog.current?.showModal()
  }

  return (
    <>
      <a className="sr-only focus:not-sr-only focus:fixed focus:z-40 focus:bg-accent focus:p-3 focus:text-canvas" href="#main">Skip to content</a>
      <Header onOpenResume={openResume} />
      <main id="main" className="scroll-mt-24">
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects onOpenProject={openProject} />
        <Certificates />
        <Contact />
      </main>
      <Footer />
      {portfolio.projects[activeProject] && (
        <ProjectDialog ref={projectDialog} project={portfolio.projects[activeProject]} onClose={() => projectTrigger.current?.focus()} />
      )}
      <ResumeDialog
        ref={resumeDialog}
        onClose={() => resumeTrigger.current?.focus()}
        resumeUrl={resolveAsset(portfolio.resumeUrl)}
        resumePreviewUrl={resolveAsset(portfolio.resumePreviewUrl)}
        name={portfolio.name}
      />
    </>
  )
}
