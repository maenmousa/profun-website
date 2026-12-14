/* Case study pop-up, used by the project cards on both sites so they always look and read the same */
import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'

export type CaseModalData = {
  title: string
  category?: string
  location?: string
  image: string
  headline?: string
  academy?: string
  body: string[]
  scope?: string[]
}
export type CaseModalLabels = { academyRole: string; scope: string; full: string; prev?: string; next?: string }
export type CaseModalNav = { onPrev: () => void; onNext: () => void; pos: number; total: number }

export default function CaseModal({ data, labels, fullHref, onClose, lenis, nav }: {
  data: CaseModalData
  labels: CaseModalLabels
  fullHref?: string
  onClose: () => void
  lenis?: () => { stop(): void; start(): void } | null | undefined
  nav?: CaseModalNav
}) {
  const closeRef = useRef<HTMLButtonElement>(null)
  const closeFn = useRef(onClose)
  closeFn.current = onClose
  const navRef = useRef(nav)
  navRef.current = nav
  const scrollRef = useRef<HTMLDivElement>(null)
  // Back to the top when stepping to another project
  useEffect(() => { scrollRef.current?.scrollTo({ top: 0 }) }, [data.title])
  useEffect(() => {
    const l = lenis?.()
    l?.stop()
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeFn.current()
      if (e.key === 'ArrowRight') navRef.current?.onNext()
      if (e.key === 'ArrowLeft') navRef.current?.onPrev()
    }
    window.addEventListener('keydown', onKey)
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = prev; l?.start() }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // Rendered into <body> so no animated parent can shift it
  return createPortal(
    <div className="fixed inset-0 z-[80] flex items-end sm:items-center justify-center bg-[#0A0A1E]/70 backdrop-blur-sm p-0 sm:p-6" onClick={onClose} role="presentation">
      <div
        role="dialog"
        aria-modal="true"
        aria-label={data.title}
        onClick={e => e.stopPropagation()}
        data-lenis-prevent
        ref={scrollRef}
        className="relative w-full max-w-[860px] max-h-[92svh] overflow-y-auto overscroll-contain bg-white shadow-[0_40px_80px_-30px_rgba(0,0,40,0.6)]"
      >
        <div className="relative aspect-[4/3] sm:aspect-[16/8] bg-[#111110]">
          <img src={data.image} alt="" className="absolute inset-0 h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
          {/* Previous / next project, within this site's list */}
          {nav && nav.total > 1 && (
            <div className="absolute left-4 top-4 flex items-center gap-2">
            <button
              type="button"
              onClick={nav.onPrev}
              aria-label={labels.prev ?? 'Previous'}
              className="w-10 h-10 rounded-full bg-black/45 text-white border border-white/40 flex items-center justify-center transition-colors hover:bg-white hover:text-[#000050]"
            >
              <svg width="14" height="10" viewBox="0 0 14 10" fill="none" aria-hidden="true" className="rotate-180"><path d="M8.5 1L13 5M13 5L8.5 9M13 5H1" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </button>
              <span className="px-2 text-[13px] font-medium text-white tabular-nums bg-black/45 py-1">{nav.pos} / {nav.total}</span>
            <button
              type="button"
              onClick={nav.onNext}
              aria-label={labels.next ?? 'Next'}
              className="w-10 h-10 rounded-full bg-black/45 text-white border border-white/40 flex items-center justify-center transition-colors hover:bg-white hover:text-[#000050]"
            >
              <svg width="14" height="10" viewBox="0 0 14 10" fill="none" aria-hidden="true" className=""><path d="M8.5 1L13 5M13 5L8.5 9M13 5H1" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </button>
            </div>
          )}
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
            {data.category && <p className="text-[13px] font-medium text-white bg-black/45 inline-block px-2.5 py-[6px] mb-3">{data.category}</p>}
            <h3 className="font-serif text-[clamp(28px,3.4vw,44px)] leading-[1.05] text-white">{data.title}</h3>
            {data.location && <p className="mt-2 text-[15px] text-white/70 font-light">{data.location}</p>}
          </div>
        </div>
        <div className="p-6 sm:p-10 space-y-4 text-[17px] text-[#1C1C1A] font-light leading-relaxed">
          {data.headline && <p className="font-serif text-[clamp(21px,2vw,26px)] text-[#000050] leading-snug">{data.headline}</p>}
          {data.academy && (
            <div className="border-l-4 border-[#F85707] bg-[#FFF4EE] px-5 py-4">
              <p className="text-[14px] font-medium text-[#F85707] mb-1">{labels.academyRole}</p>
              <p className="text-[#1C1C1A] font-normal">{data.academy}</p>
            </div>
          )}
          {data.body.map((p, i) => <p key={i}>{p}</p>)}
          {!!data.scope?.length && (
            <div className="pt-2">
              <p className="text-[14px] font-medium text-[#6B6B65] mb-2.5">{labels.scope}</p>
              <ul className="flex flex-wrap gap-2">
                {data.scope.map(x => {
                  const training = /train/i.test(x)
                  return <li key={x} className={`text-[14px] px-3 py-1.5 border ${training ? 'bg-[#000050] border-[#000050] text-white font-medium' : 'border-[#E2E0DB] text-[#4A4A45]'}`}>{x}</li>
                })}
              </ul>
            </div>
          )}
          {fullHref && (
            <a href={fullHref} onClick={() => onClose()} className="inline-flex items-center gap-2 pt-2 text-[15px] font-medium text-[#F85707] hover:gap-3 transition-all">
              {labels.full} <span aria-hidden="true">&rarr;</span>
            </a>
          )}
        </div>
      </div>
    </div>,
    document.body,
  )
}
