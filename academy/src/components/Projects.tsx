import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { caseBySlug } from '../../../profun/src/cases'
import type React from 'react'
import { useInView } from '../hooks/useInView'
import { PROJECTS as projects } from '../data'
import { COPY as P } from '../copy'
import { getLenis } from '../lib/smooth'


const revealDelays = [
  'delay-100',
  'delay-200',
  'delay-300',
  'delay-[400ms]',
  'delay-[500ms]',
  'delay-[600ms]',
  'delay-[700ms]',
  'delay-[800ms]',
  'delay-[900ms]',
]

export default function Projects() {
  const [openCard, setOpenCard] = useState<number | null>(null)
  const [caseOpen, setCaseOpen] = useState<number | null>(null)
  const { ref, inView } = useInView()

  // Close an open summary when tapping anywhere outside the cards
  useEffect(() => {
    if (openCard === null) return
    const close = (e: PointerEvent) => {
      if (!(e.target as Element).closest?.('.proj-card')) setOpenCard(null)
    }
    document.addEventListener('pointerdown', close)
    return () => document.removeEventListener('pointerdown', close)
  }, [openCard])
  const railRef = useRef<HTMLDivElement>(null)
  const dragRef = useRef({ active: false, startX: 0, scrollLeft: 0 })
  const [isDragging, setIsDragging] = useState(false)
  const [progress, setProgress] = useState(0)

  const updateProgress = () => {
    const rail = railRef.current
    if (!rail) return

    const scrollableWidth = rail.scrollWidth - rail.clientWidth
    const nextProgress = scrollableWidth > 0 ? (rail.scrollLeft / scrollableWidth) * 100 : 0
    setProgress(Math.min(100, Math.max(0, nextProgress)))
  }

  useEffect(() => {
    const handleMouseMove = (event: MouseEvent) => {
      const rail = railRef.current
      if (!rail || !dragRef.current.active) return

      event.preventDefault()
      const distance = (event.clientX - dragRef.current.startX) * 1.15
      rail.scrollLeft = dragRef.current.scrollLeft - distance
    }

    const stopDragging = () => {
      dragRef.current.active = false
      setIsDragging(false)
    }

    const handleResize = () => updateProgress()

    window.addEventListener('mousemove', handleMouseMove)
    window.addEventListener('mouseup', stopDragging)
    window.addEventListener('blur', stopDragging)
    window.addEventListener('resize', handleResize)

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('mouseup', stopDragging)
      window.removeEventListener('blur', stopDragging)
      window.removeEventListener('resize', handleResize)
    }
  }, [])

  const startDragging = (event: React.MouseEvent<HTMLDivElement>) => {
    if (event.button !== 0 || !railRef.current) return

    dragRef.current = {
      active: true,
      startX: event.clientX,
      scrollLeft: railRef.current.scrollLeft,
    }
    setIsDragging(true)
  }

  return (
    <section
      id="projects"
      ref={ref as React.RefObject<HTMLElement>}
      aria-labelledby="projects-heading"
      className="overflow-hidden bg-[#1C1C1C] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1920px] px-6 sm:px-12">
        <div
          className={`transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none ${
            inView ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
          }`}
        >
          <p className="mb-4 text-[20px] font-semibold text-[#F85707]">{P.home.projects_eyebrow}</p>

          <div className="flex items-end justify-between gap-8">
            <h2
              id="projects-heading"
              className="max-w-[900px] font-serif text-balance text-[clamp(38px,4vw,60px)] leading-[1.1] tracking-[-0.01em] text-white"
            >
              {P.home.projects_title}
            </h2>
            <p className="hidden shrink-0 pb-2 text-[16px] font-medium text-white/50 lg:block">
              {P.home.projects_hint}
            </p>
          </div>

          <div className="relative mt-10 h-px overflow-hidden bg-white/10">
            <div
              className="absolute inset-y-0 left-0 bg-[#F85707] transition-[width] duration-100 ease-out motion-reduce:transition-none"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>

      <div
        ref={railRef}
        role="region"
        aria-label="Selected projects"
        tabIndex={0}
        onMouseDown={startDragging}
        onScroll={updateProgress}
        className={`mt-14 flex snap-x snap-mandatory gap-5 overflow-x-auto overscroll-x-contain pl-6 pr-6 sm:pl-12 sm:pr-12 min-[1920px]:pl-[calc((100vw-1920px)/2+48px)] scroll-pl-6 sm:scroll-pl-12 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${
          isDragging ? 'cursor-grabbing select-none' : 'cursor-grab'
        }`}
      >
        {projects.map((project, index) => (
          <article
            key={project.title}
            data-open={openCard === index}
            onPointerLeave={e => { if (e.pointerType === 'mouse') setOpenCard(o => (o === index ? null : o)) }}
            className={`group proj-card relative aspect-[3/4] w-[clamp(240px,22vw,300px)] shrink-0 snap-start overflow-hidden bg-[#111110] transition-[opacity,transform] duration-[800ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none lg:hover:-translate-y-1.5 ${revealDelays[index]} ${
              inView ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
            }`}
          >
            <img
              src={project.image}
              alt={project.title}
              draggable={false}
              className="h-full w-full object-cover transition-transform duration-[800ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transform-none motion-reduce:transition-none group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black/20" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-transparent" />
            <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-black/45 to-transparent" />

            {/* Category, pinned top-left on every card */}
            <p className="proj-tag absolute left-5 top-5 max-w-[calc(100%-5.75rem)] text-[13px] font-medium text-white bg-black/45 px-2.5 py-[7px] leading-tight text-balance">
              {project.category.replace(/-/g, '\u2011')}
            </p>

            {/* Info toggle (tap on touch screens) */}
            <button
              type="button"
              onMouseDown={e => e.stopPropagation()}
              onClick={e => {
                setOpenCard(o => (o === index ? null : index))
                // Drop focus after a mouse or touch click so the card never stays stuck open
                if (e.detail > 0) e.currentTarget.blur()
              }}
              aria-expanded={openCard === index}
              aria-label={`About ${project.title}`}
              className="proj-info absolute right-5 top-5 z-10 w-9 h-9 rounded-full border border-white/40 bg-black/40 text-white flex items-center justify-center transition-all duration-300 hover:bg-white hover:text-[#000050] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F85707]"
            >
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true"><path d="M7 1.5v11M1.5 7h11" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
            </button>

            <div className="absolute inset-x-0 bottom-0 p-6">
              <h3 className="proj-title font-serif text-[clamp(24px,2.4vw,32px)] leading-[1.08] text-white">
                {project.title}
              </h3>
              {'location' in project && (
                <div className="proj-loc grid">
                  <div className="overflow-hidden">
                    <p className="pt-3 text-[15px] font-light text-white/60">{project.location}</p>
                  </div>
                </div>
              )}
              {/* About: revealed on hover, focus or tap */}
              <div className="proj-about grid">
                <div className="overflow-hidden">
                  <p className="pt-4 mt-4 border-t border-white/20 text-[14px] leading-normal lg:text-[15px] lg:leading-relaxed text-white/90">{project.about}</p>
                  {((project.body && project.body.length > 0) || caseBySlug(project.caseSlug)) && (
                    <button
                      type="button"
                      onMouseDown={e => e.stopPropagation()}
                      onClick={() => setCaseOpen(index)}
                      className="mt-4 inline-flex items-center gap-2 text-[14px] font-medium text-white hover:text-[#F85707] transition-colors"
                    >
                      {P.home.projects_case} <span aria-hidden="true">&rarr;</span>
                    </button>
                  )}
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
      {caseOpen !== null && projects[caseOpen] && <CaseStudy project={projects[caseOpen]} onClose={() => setCaseOpen(null)} />}
    </section>
  )
}

/* Case study for a project, opened from its card */
function CaseStudy({ project, onClose }: { project: (typeof projects)[number]; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    const lenis = getLenis()
    lenis?.stop()
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKey)
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = prev; lenis?.start() }
  }, [onClose])
  // Text comes from the matching ProFun case study when there is one, so both sites stay in step
  const pfCase = caseBySlug(project.caseSlug)
  const body = pfCase?.body.length ? pfCase.body : (project.body ?? [])
  // Rendered into <body> so no animated parent can shift it
  return createPortal(
    <div className="fixed inset-0 z-[80] flex items-end sm:items-center justify-center bg-[#0A0A1E]/70 backdrop-blur-sm p-0 sm:p-6" onClick={onClose} role="presentation">
      <div
        role="dialog"
        aria-modal="true"
        aria-label={project.title}
        onClick={e => e.stopPropagation()}
        data-lenis-prevent
        className="relative w-full max-w-[860px] max-h-[92svh] overflow-y-auto overscroll-contain bg-white shadow-[0_40px_80px_-30px_rgba(0,0,40,0.6)]"
      >
        <div className="relative aspect-[16/8] bg-[#111110]">
          <img src={project.image} alt="" className="absolute inset-0 h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="absolute right-4 top-4 w-10 h-10 rounded-full bg-black/45 text-white border border-white/40 flex items-center justify-center hover:bg-white hover:text-[#000050] transition-colors"
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true"><path d="M2 2l10 10M12 2L2 12" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
          </button>
          <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
            <p className="text-[13px] font-medium text-white bg-black/45 inline-block px-2.5 py-[6px] mb-3">{project.category}</p>
            <h3 className="font-serif text-[clamp(28px,3.4vw,44px)] leading-[1.05] text-white">{project.title}</h3>
            {project.location && <p className="mt-2 text-[15px] text-white/70 font-light">{project.location}</p>}
          </div>
        </div>
        <div className="p-6 sm:p-10 space-y-4 text-[17px] text-[#1C1C1A] font-light leading-relaxed">
          {pfCase?.headline && <p className="font-serif text-[clamp(21px,2vw,26px)] text-[#000050] leading-snug">{pfCase.headline}</p>}
          {/* What the Academy did on this project */}
          {pfCase?.academy && (
            <div className="border-l-4 border-[#F85707] bg-[#FFF4EE] px-5 py-4">
              <p className="text-[14px] font-medium text-[#F85707] mb-1">{P.home.projects_academy_role}</p>
              <p className="text-[#1C1C1A] font-normal">{pfCase.academy}</p>
            </div>
          )}
          {body.map((p, i) => <p key={i}>{p}</p>)}
          {!!pfCase?.scope?.length && (
            <div className="pt-2">
              <p className="text-[14px] font-medium text-[#6B6B65] mb-2.5">{P.home.projects_scope}</p>
              <ul className="flex flex-wrap gap-2">
                {pfCase.scope.map(x => {
                  const training = /train/i.test(x)
                  return <li key={x} className={`text-[14px] px-3 py-1.5 border ${training ? 'bg-[#000050] border-[#000050] text-white font-medium' : 'border-[#E2E0DB] text-[#4A4A45]'}`}>{x}</li>
                })}
              </ul>
            </div>
          )}
          {project.caseSlug && (
            pfCase && <a href={`../profun/index.html#/work/${project.caseSlug}`} className="inline-flex items-center gap-2 pt-2 text-[15px] font-medium text-[#F85707] hover:gap-3 transition-all">
              {P.home.projects_case_full} <span aria-hidden="true">&rarr;</span>
            </a>
          )}
        </div>
      </div>
    </div>,
    document.body,
  )
}
